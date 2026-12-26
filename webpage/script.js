// JavaScript: สิ่งที่เกิดขึ้นตอนกด

// สลับแท็บ
const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

function openTab(name) {
  tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  pages.forEach((p) => p.classList.toggle("active", p.id === name));
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => openTab(tab.dataset.tab));
});

// แท็บย่อยในหน้าคำแนะนำใช้ยา
const subtabs = document.querySelectorAll(".subtab");
const adviceGroups = document.querySelectorAll(".adviceGroup");
subtabs.forEach((st) => {
  st.addEventListener("click", () => {
    subtabs.forEach((s) => s.classList.remove("active"));
    adviceGroups.forEach((g) => g.classList.remove("active"));
    st.classList.add("active");
    document.getElementById("sub-" + st.dataset.sub).classList.add("active");
  });
});

// ระบบตรวจสอบยา (ดึงข้อมูลยาจาก API)
let medicines = [];

fetch("/api/medicines")
  .then((res) => res.json())
  .then((data) => (medicines = data));

const medNameResult = document.getElementById("medNameResult");
document.getElementById("medSearchBtn").addEventListener("click", () => {
  const word = document.getElementById("medName").value.trim().toLowerCase();
  if (!word) {
    medNameResult.textContent = "พิมพ์ชื่อยาก่อนกดค้นหา";
    return;
  }
  if (medicines.length === 0) {
    medNameResult.textContent = "กำลังโหลดข้อมูลยา ลองกดค้นหาใหม่อีกครั้ง";
    return;
  }
  const med = medicines.find((m) => {
    const n = m.name.toLowerCase();
    return n.includes(word) || word.includes(n);
  });
  medNameResult.innerHTML = med
    ? "<strong>" + med.name + "</strong><br>สรรพคุณ: " + med.use + "<br>วิธีใช้: " + med.how
    : "ไม่พบข้อมูลยานี้";
  addHistory("med", med ? "ค้นชื่อยา พบ " + med.name : "ค้นชื่อยา " + word + " ไม่พบข้อมูล");
});

document.getElementById("medName").addEventListener("keydown", (e) => {
  if (e.key === "Enter") document.getElementById("medSearchBtn").click();
});

// ระบบตรวจสอบอาการ (แสดงทุกอาการในหน้าเดียว แยกโซนฉุกเฉิน/ทั่วไป)
const symptomZones = [
  {
    title: "อาการวิกฤต",
    critical: true,
    groups: [
      {
        name: "หัวใจและทางเดินหายใจ",
        items: [
          "เจ็บแน่นหน้าอกรุนแรง ร้าวไปแขน กราม หรือหลัง",
          "หายใจลำบาก หอบเหนื่อยมาก หรือริมฝีปาก/ปลายมือปลายเท้าเขียว",
        ],
      },
      {
        name: "สมองและระบบประสาท",
        items: [
          "หมดสติ ไม่รู้สึกตัว หรือเรียกไม่ตื่น",
          "ชักกระตุก",
          "พูดไม่ชัด ปากเบี้ยว อ่อนแรงครึ่งตัว",
          "ไข้สูงมากร่วมกับซึม สับสน หรือคอแข็ง",
        ],
      },
      {
        name: "อาการแพ้และพิษ",
        items: [
          "แพ้อย่างรุนแรง หน้าบวม ปากบวม ผื่นลมพิษขึ้นเร็ว หายใจมีเสียงหวีด",
          "ได้รับสารพิษ สารเคมี หรือกินยาเกินขนาด",
        ],
      },
      {
        name: "อุบัติเหตุและบาดเจ็บ",
        items: [
          "บาดเจ็บสาหัส หรือสงสัยกระดูกหักผิดรูป",
          "ถูกไฟไหม้ น้ำร้อนลวกเป็นบริเวณกว้าง หรือถูกไฟฟ้าช็อต",
        ],
      },
      {
        name: "ท้องและการตั้งครรภ์",
        items: ["ปวดท้องรุนแรงมาก กดเจ็บ ท้องแข็ง", "ตกเลือด หรือมีปัญหาฉุกเฉินในการตั้งครรภ์"],
      },
    ],
  },
  {
    title: "อาการทั่วไป",
    critical: false,
    groups: [
      {
        name: "ไข้/ปวดหัว",
        items: ["มีไข้ต่ำๆ ตัวร้อน", "ปวดหัว ปวดเมื่อยตามตัว", "เวียนศีรษะ หน้ามืดเล็กน้อย (ไม่หมดสติ)"],
      },
      {
        name: "ทางเดินหายใจทั่วไป",
        items: ["คัดจมูก น้ำมูกไหล เจ็บคอ ไอ"],
      },
      {
        name: "ระบบทางเดินอาหาร",
        items: ["ท้องเสีย ปวดท้องเล็กน้อย", "คลื่นไส้ อาเจียนเล็กน้อย", "แสบท้อง ท้องอืด กรดไหลย้อน"],
      },
      {
        name: "ผิวหนัง/กล้ามเนื้อ",
        items: ["ผื่นคันเล็กน้อย แมลงสัตว์กัดต่อย", "ปวดหลัง ปวดข้อ กล้ามเนื้อเคล็ด"],
      },
    ],
  },
];

const symptomList = document.getElementById("symptomList");
const allSymptoms = [];
symptomZones.forEach((z) => {
  const zone = document.createElement("div");
  zone.className = "zone " + (z.critical ? "danger" : "safe");
  const zoneTitle = document.createElement("h3");
  zoneTitle.textContent = z.title;
  zone.appendChild(zoneTitle);
  z.groups.forEach((g) => {
    const group = document.createElement("div");
    group.className = "sgroup";
    const gTitle = document.createElement("h4");
    gTitle.textContent = g.name;
    group.appendChild(gTitle);
    g.items.forEach((item) => {
      const i = allSymptoms.length;
      allSymptoms.push({ name: item, critical: z.critical });
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = i;
      label.appendChild(box);
      label.appendChild(document.createTextNode(" " + item));
      group.appendChild(label);
    });
    zone.appendChild(group);
  });
  symptomList.appendChild(zone);
});

const RED_FLAGS = ["เจ็บแน่นหน้าอก", "หายใจลำบาก", "หมดสติ", "แพ้อย่างรุนแรง"];

const erResult = document.getElementById("erResult");
document.getElementById("checkBtn").addEventListener("click", () => {
  const checked = [...symptomList.querySelectorAll("input:checked")].map((b) => allSymptoms[Number(b.value)]);
  if (checked.length === 0) {
    erResult.className = "res-white";
    erResult.innerHTML =
      "<strong>ยังไม่พบอาการที่เสี่ยงอันตราย</strong>สังเกตอาการต่อไป ถ้าต้องการประเมิน โปรดติ๊กอาการด้านบนอย่างน้อย 1 ข้อแล้วกดประมวลผล";
    return;
  }
  const critical = checked.filter((s) => s.critical);
  const reds = critical.filter((s) => RED_FLAGS.some((f) => s.name.includes(f)));
  let cls, title, desc, btns;
  if (reds.length > 0) {
    cls = "res-red";
    title = "วิกฤตสูงสุด — อาการอันตรายถึงชีวิต";
    desc = "โทร 1669 หรือรีบไปห้องฉุกเฉินทันที (อาการ: " + reds.map((s) => s.name).join(", ") + ")";
    btns =
      '<a class="resBtn resBtn-call" href="tel:1669">โทร 1669 ทันที</a>' +
      '<button class="resBtn resBtn-go" data-goto="hosp">หาโรงพยาบาลใกล้ฉัน</button>';
  } else if (critical.length > 0) {
    cls = "res-pink";
    title = "เร่งด่วน — อาการรุนแรง";
    desc = "ควรรีบไปโรงพยาบาลโดยเร็วที่สุด (อาการ: " + critical.map((s) => s.name).join(", ") + ")";
    btns =
      '<button class="resBtn resBtn-go" data-goto="hosp">หาโรงพยาบาลใกล้ฉัน</button>' +
      '<a class="resBtn resBtn-call" href="tel:1669">โทร 1669</a>';
  } else {
    cls = "res-green";
    title = "ปานกลาง — ยังไม่ถึงขั้นฉุกเฉิน";
    desc =
      "พักผ่อน ดื่มน้ำ และสังเกตอาการ ถ้าไม่ดีขึ้นใน 2-3 วันหรืออาการรุนแรงขึ้น ให้ไปพบแพทย์ที่คลินิกหรือโรงพยาบาลใกล้บ้าน (อาการ: " +
      checked.map((s) => s.name).join(", ") + ")";
    btns = '<button class="resBtn resBtn-go" data-goto="advice">ดูคำแนะนำใช้ยา</button>';
  }
  erResult.className = cls;
  erResult.innerHTML = "<strong>" + title + "</strong>" + desc + "<br>" + btns;
  erResult.querySelectorAll("[data-goto]").forEach((b) => {
    b.addEventListener("click", () => {
      openTab(b.dataset.goto);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
  addHistory(
    "er",
    "ตรวจอาการ: " + checked.map((s) => s.name).join(", ") + " → " + title
  );
});

// ระบบหาโรงพยาบาลใกล้ฉัน (ดึงข้อมูลจริงจาก OpenStreetMap ไม่ต้องใช้ API Key)
const hospList = document.getElementById("hospList");
const hospNote = document.getElementById("hospNote");
const findHospBtn = document.getElementById("findHospBtn");
const nearMeBtn = document.getElementById("nearMeBtn");

function showHospNote(msg, type) {
  hospNote.textContent = msg;
  hospNote.className = type;
}

function setHospLoading(on, msg) {
  findHospBtn.disabled = on;
  nearMeBtn.disabled = on;
  if (on) showHospNote(msg, "loading");
}

// หาระยะทางแบบเส้นตรงเป็นกิโลเมตร
function distKm(lat1, lon1, lat2, lon2) {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ขั้นที่ 1: หาพิกัดและขอบเขตของจังหวัด/อำเภอที่พิมพ์ ด้วย Nominatim
async function findArea(word) {
  const url =
    "https://nominatim.openstreetmap.org/search?format=json&countrycodes=th&accept-language=th&limit=1&q=" +
    encodeURIComponent(word);
  const res = await fetch(url);
  if (!res.ok) throw new Error("net");
  const data = await res.json();
  return data[0] || null;
}

// ขั้นที่ 2: ค้นหาโรงพยาบาล (amenity=hospital) ด้วย Overpass API มีเซิร์ฟเวอร์สำรอง
async function overpass(query) {
  const servers = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];
  for (const s of servers) {
    try {
      const res = await fetch(s, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "data=" + encodeURIComponent(query),
      });
      if (!res.ok) continue;
      return await res.json();
    } catch (e) {}
  }
  throw new Error("net");
}

function areaQuery(area) {
  const b = area.boundingbox.map(Number); // [ใต้, เหนือ, ตะวันตก, ตะวันออก]
  const box = b[0] + "," + b[2] + "," + b[1] + "," + b[3];
  return '[out:json][timeout:30];(node["amenity"="hospital"](' + box + ');way["amenity"="hospital"](' + box + '););out center;';
}

function aroundQuery(me, radius) {
  const around = "around:" + radius + "," + me.lat + "," + me.lon;
  return '[out:json][timeout:30];(node["amenity"="hospital"](' + around + ');way["amenity"="hospital"](' + around + '););out center;';
}

// รวมผลจาก Overpass เป็นลิสต์โรงพยาบาล (ตัดที่ไม่มีชื่อและชื่อซ้ำ)
function toHospitalList(data) {
  const seen = [];
  const list = [];
  (data.elements || []).forEach((el) => {
    const lat = el.lat !== undefined ? el.lat : el.center && el.center.lat;
    const lon = el.lon !== undefined ? el.lon : el.center && el.center.lon;
    const tags = el.tags || {};
    const name = tags["name:th"] || tags.name || tags["name:en"];
    if (!name || lat === undefined || lon === undefined || seen.includes(name)) return;
    seen.push(name);
    list.push({ name: name, lat: lat, lon: lon, tags: tags });
  });
  return list;
}

// ประกอบที่อยู่จากข้อมูลของโรงพยาบาล (บ้านเลขที่ ถนน ตำบล อำเภอ จังหวัด)
function hospAddress(h) {
  const parts = [];
  ["addr:housenumber", "addr:street", "addr:subdistrict", "addr:district", "addr:city", "addr:province"].forEach((k) => {
    const v = h.tags[k];
    if (v && !parts.includes(v)) parts.push(v);
  });
  return parts.join(" ");
}

// แสดงลิสต์โรงพยาบาล เรียงจากใกล้จุดกึ่งกลางพื้นที่ (หรือตำแหน่งของเรา) ออกไป
function renderHospitals(list, center, fromMe, fallbackArea) {
  list.forEach((h) => {
    h.dist = distKm(center.lat, center.lon, h.lat, h.lon);
  });
  list.sort((a, b) => a.dist - b.dist);
  hospList.innerHTML = "";
  list.forEach((h) => {
    const li = document.createElement("li");
    const name = document.createElement("strong");
    name.textContent = h.name;
    li.appendChild(name);
    li.appendChild(document.createElement("br"));
    const addr = document.createElement("span");
    addr.textContent = hospAddress(h) || fallbackArea || "ไม่มีข้อมูลที่อยู่";
    li.appendChild(addr);
    if (fromMe) {
      li.appendChild(document.createElement("br"));
      const dist = document.createElement("span");
      dist.className = "dist";
      dist.textContent = "ห่างจากคุณประมาณ " + h.dist.toFixed(1) + " กม.";
      li.appendChild(dist);
    }
    li.appendChild(document.createElement("br"));
    const link = document.createElement("a");
    link.href =
      "https://www.google.com/maps/dir/?api=1&destination=" + h.lat + "," + h.lon +
      (fromMe ? "&origin=" + center.lat + "," + center.lon : "");
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "เปิดเส้นทางใน Google Maps";
    li.appendChild(link);
    hospList.appendChild(li);
  });
}

// ค้นหาจากชื่อจังหวัด/อำเภอที่พิมพ์
async function searchByArea() {
  const word = document.getElementById("myAddress").value.trim();
  hospList.innerHTML = "";
  if (!word) {
    showHospNote("กรุณาพิมพ์ชื่อจังหวัดหรืออำเภอก่อน เช่น เชียงใหม่, แม่ริม, หาดใหญ่", "warn");
    return;
  }
  setHospLoading(true, "กำลังค้นหาพื้นที่ " + word + " ...");
  try {
    const area = await findArea(word);
    if (!area) {
      showHospNote("ไม่พบพื้นที่ชื่อนี้ในประเทศไทย ลองตรวจสอบการสะกด หรือพิมพ์ชื่อเต็ม เช่น กรุงเทพมหานคร", "warn");
      return;
    }
    const placeName = area.display_name.replace(", ประเทศไทย", "");
    setHospLoading(true, "พบพื้นที่ " + placeName + " กำลังค้นหาโรงพยาบาลในพื้นที่ ...");
    const data = await overpass(areaQuery(area));
    const list = toHospitalList(data);
    if (list.length === 0) {
      showHospNote("ไม่พบข้อมูลโรงพยาบาลใน" + placeName + " จาก OpenStreetMap", "warn");
      return;
    }
    renderHospitals(list, { lat: Number(area.lat), lon: Number(area.lon) }, false, placeName);
    showHospNote("พบ " + list.length + " โรงพยาบาลใน" + placeName + " (เรียงจากใกล้จุดกึ่งกลางพื้นที่ออกไป)", "info");
    addHistory("hosp", "หาโรงพยาบาลที่ " + word + " พบ " + list.length + " แห่ง");
  } catch (e) {
    showHospNote("เชื่อมต่อ OpenStreetMap ไม่สำเร็จ ลองกดค้นหาใหม่อีกครั้ง", "warn");
  } finally {
    setHospLoading(false);
  }
}

// ค้นหาจากตำแหน่งปัจจุบันของผู้ใช้ (Geolocation)
function searchNearMe() {
  if (!navigator.geolocation) {
    showHospNote("เบราว์เซอร์นี้ไม่รองรับการใช้ตำแหน่ง กรุณาพิมพ์ชื่อจังหวัดหรืออำเภอแทน", "warn");
    return;
  }
  hospList.innerHTML = "";
  setHospLoading(true, "กำลังขออนุญาตและระบุตำแหน่งของคุณ ...");
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const me = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      setHospLoading(true, "ระบุตำแหน่งได้แล้ว กำลังค้นหาโรงพยาบาลในรัศมี 10 กม. ...");
      try {
        let radius = 10000;
        let list = toHospitalList(await overpass(aroundQuery(me, radius)));
        if (list.length === 0) {
          setHospLoading(true, "ไม่พบในรัศมี 10 กม. กำลังขยายค้นหาเป็น 30 กม. ...");
          radius = 30000;
          list = toHospitalList(await overpass(aroundQuery(me, radius)));
        }
        if (list.length === 0) {
          showHospNote("ไม่พบโรงพยาบาลใกล้ตำแหน่งของคุณ ลองพิมพ์ชื่อจังหวัดหรืออำเภอแทน", "warn");
          return;
        }
        renderHospitals(list, me, true, null);
        showHospNote("พบ " + list.length + " โรงพยาบาลในรัศมี " + radius / 1000 + " กม. จากตำแหน่งของคุณ (เรียงจากใกล้ไปไกล)", "info");
        addHistory("hosp", "ใช้ตำแหน่งปัจจุบัน พบ " + list.length + " โรงพยาบาลใกล้คุณ");
      } catch (e) {
        showHospNote("เชื่อมต่อ OpenStreetMap ไม่สำเร็จ ลองกดใหม่อีกครั้ง", "warn");
      } finally {
        setHospLoading(false);
      }
    },
    (err) => {
      setHospLoading(false);
      showHospNote(
        err.code === 1
          ? "ไม่ได้รับอนุญาตให้ใช้ตำแหน่งของคุณ กรุณากดอนุญาตในเบราว์เซอร์ หรือพิมพ์ชื่อจังหวัด/อำเภอแทน"
          : "หาตำแหน่งของคุณไม่สำเร็จ ลองอีกครั้ง หรือพิมพ์ชื่อจังหวัด/อำเภอแทน",
        "warn"
      );
    },
    { timeout: 15000 }
  );
}

findHospBtn.addEventListener("click", searchByArea);
nearMeBtn.addEventListener("click", searchNearMe);
document.getElementById("myAddress").addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchByArea();
});

// ระบบประวัติการค้นหา (เก็บในหน้าเว็บ หายเมื่อรีเฟรช)
const historyList = document.getElementById("historyList");
const historyData = [];
const historyLabels = { med: "ยา", er: "อาการ", hosp: "โรงพยาบาล" };

function addHistory(type, text) {
  historyData.unshift({
    type: type,
    text: text,
    time: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
  });
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  if (historyData.length === 0) {
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "ยังไม่มีประวัติ ลองใช้ระบบตรวจยา ตรวจอาการ หรือหาโรงพยาบาลดู";
    historyList.appendChild(li);
    return;
  }
  historyData.forEach((h) => {
    const li = document.createElement("li");
    li.innerHTML =
      "<span class='chip chip-" + h.type + "'>" + historyLabels[h.type] +
      "</span> " + h.text + " <span class='time'>" + h.time + " น.</span>";
    historyList.appendChild(li);
  });
}

document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  historyData.length = 0;
  renderHistory();
});

renderHistory();

// ปุ่มประวัติมุมบนซ้าย (แถบข้างแบบ ChatGPT)
const historyBtn = document.getElementById("historyBtn");
const historyPanel = document.getElementById("historyPanel");
const historyOverlay = document.getElementById("historyOverlay");

function setHistoryOpen(open) {
  historyPanel.classList.toggle("open", open);
  historyOverlay.classList.toggle("open", open);
}

historyBtn.addEventListener("click", () => setHistoryOpen(true));
document.getElementById("historyCloseBtn").addEventListener("click", () => setHistoryOpen(false));
historyOverlay.addEventListener("click", () => setHistoryOpen(false));
