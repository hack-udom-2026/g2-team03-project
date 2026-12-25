import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";
import { medicines } from "./medicines-data.js";

const app = express();
app.use(express.json());

let ready = null;

function setupDatabase() {
  if (!ready) {
    ready = (async () => {
      await env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS medicines (" +
          "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
          "name TEXT NOT NULL, " +
          "category TEXT NOT NULL, " +
          "color TEXT NOT NULL, " +
          "use TEXT NOT NULL, " +
          "how TEXT NOT NULL" +
          ")"
      ).run();
      const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM medicines").first();
      if (!row || row.n === 0) {
        for (const m of medicines) {
          await env.DB.prepare(
            "INSERT INTO medicines (name, category, color, use, how) VALUES (?, ?, ?, ?, ?)"
          )
            .bind(m.name, m.category, m.color, m.use, m.how)
            .run();
        }
      }
    })();
  }
  return ready;
}

app.get("/api/medicines", async (req, res) => {
  await setupDatabase();
  const { results } = await env.DB.prepare("SELECT * FROM medicines ORDER BY id").all();
  res.json(results);
});

// โรงพยาบาลใกล้ฉัน: ค้นสดจากแผนที่ OpenStreetMap
const OVERPASS_URLS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
let goodOverpass = null;

function fetchWithTimeout(url, ms, options) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { ...options, signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

async function callOverpass(query) {
  const urls = goodOverpass
    ? [goodOverpass, ...OVERPASS_URLS.filter((u) => u !== goodOverpass)]
    : OVERPASS_URLS;
  const fails = [];
  for (const u of urls) {
    try {
      const res = await fetchWithTimeout(u, 25000, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
          "User-Agent": "healthcheck-student-app/1.0",
        },
        body: "data=" + encodeURIComponent(query),
      });
      if (!res.ok) {
        fails.push(new URL(u).host + " ตอบ " + res.status);
        continue;
      }
      const data = await res.json();
      goodOverpass = u;
      return data;
    } catch (err) {
      fails.push(new URL(u).host + " หมดเวลา");
    }
  }
  throw new Error("ลองครบทุกเซิร์ฟเวอร์แล้ว: " + fails.join(" / "));
}

async function geocode(query) {
  try {
    const res = await fetchWithTimeout(
      "https://photon.komoot.io/api/?q=" + encodeURIComponent(query) +
        "&lang=th&limit=5&bbox=97.0,5.0,106.0,21.0",
      10000
    );
    if (res.ok) {
      const data = await res.json();
      const list = data.features || [];
      const f = list.find((x) => x.properties && x.properties.countrycode === "TH") || list[0];
      if (f && f.geometry) {
        return { lat: f.geometry.coordinates[1], lng: f.geometry.coordinates[0], label: f.properties.name || query };
      }
    }
  } catch (err) {}
  try {
    const res = await fetchWithTimeout(
      "https://nominatim.openstreetmap.org/search?q=" + encodeURIComponent(query) +
        "&countrycodes=th&format=json&limit=1&accept-language=th",
      10000,
      { headers: { "User-Agent": "healthcheck-student-app/1.0" } }
    );
    if (res.ok) {
      const places = await res.json();
      if (Array.isArray(places) && places.length > 0) {
        return { lat: Number(places[0].lat), lng: Number(places[0].lon), label: query };
      }
    }
  } catch (err) {}
  return null;
}

function distKm(lat1, lng1, lat2, lng2) {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function hospitalsAround(lat, lng, km) {
  const area = "around:" + km + "," + lat + "," + lng;
  const query =
    "[out:json][timeout:25];(" +
    'node(' + area + ')["amenity"~"^(hospital|clinic)$"];' +
    'way(' + area + ')["amenity"~"^(hospital|clinic)$"];' +
    ");out center;";
  const data = await callOverpass(query);
  const seen = new Set();
  const items = [];
  for (const el of data.elements || []) {
    const name = el.tags && el.tags.name;
    const elLat = el.lat != null ? el.lat : el.center ? el.center.lat : null;
    const elLng = el.lon != null ? el.lon : el.center ? el.center.lon : null;
    if (!name || elLat == null || elLng == null) continue;
    const key = name + "@" + elLat.toFixed(3) + "," + elLng.toFixed(3);
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      name: name,
      type: el.tags.amenity === "hospital" ? "โรงพยาบาล" : "คลินิก/รพ.สต.",
      lat: elLat,
      lng: elLng,
      km: distKm(lat, lng, elLat, elLng),
    });
  }
  items.sort((a, b) => a.km - b.km);
  return items.slice(0, 20);
}

async function hospitalsNearSmart(lat, lng) {
  let items = await hospitalsAround(lat, lng, 10);
  if (items.length === 0) {
    items = await hospitalsAround(lat, lng, 25);
  }
  return items;
}

app.get("/api/hospitals/near", async (req, res) => {
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  if (!isFinite(lat) || !isFinite(lng)) {
    return res.status(400).json({ error: "ต้องระบุพิกัด lat และ lng" });
  }
  try {
    res.json({ place: null, items: await hospitalsNearSmart(lat, lng) });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "แผนที่ไม่ตอบสนอง (" + err.message + ")" });
  }
});

app.get("/api/hospitals/search", async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) {
    return res.status(400).json({ error: "กรุณาพิมพ์ที่อยู่ก่อน" });
  }
  try {
    const geo = await geocode(q);
    if (!geo) {
      return res.status(404).json({
        error: "ไม่พบที่อยู่นี้ ลองพิมพ์ชื่อตำบล อำเภอ หรือจังหวัด เช่น เชียงใหม่",
      });
    }
    const items = await hospitalsNearSmart(geo.lat, geo.lng);
    res.json({ place: geo.label, items: items });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "ค้นหาไม่สำเร็จ (" + err.message + ")" });
  }
});

app.get("/api/hospitals/check", async (req, res) => {
  const report = {};
  const geo = await geocode("เชียงใหม่");
  report.geocode = geo ? "ใช้ได้ (" + geo.label + " " + geo.lat + "," + geo.lng + ")" : "ใช้ไม่ได้";
  try {
    const items = await hospitalsAround(18.7883, 98.9859, 2000);
    report.overpass = "ใช้ได้ (" + (goodOverpass ? new URL(goodOverpass).host : "?") + ") พบ " + items.length + " แห่งรอบเชียงใหม่";
  } catch (err) {
    report.overpass = "ใช้ไม่ได้ " + err.message;
  }
  res.json(report);
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
