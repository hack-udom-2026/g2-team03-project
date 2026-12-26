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
          "name_en TEXT NOT NULL DEFAULT '', " +
          "category TEXT NOT NULL, " +
          "color TEXT NOT NULL, " +
          "use TEXT NOT NULL, " +
          "how TEXT NOT NULL" +
          ")"
      ).run();
      const columns = await env.DB.prepare("PRAGMA table_info(medicines)").all();
      if (!columns.results.some((c) => c.name === "name_en")) {
        await env.DB.prepare("ALTER TABLE medicines ADD COLUMN name_en TEXT NOT NULL DEFAULT ''").run();
      }
      const { results } = await env.DB.prepare("SELECT id, name, name_en FROM medicines").all();
      const byName = new Map(results.map((r) => [r.name, r]));
      const toInsert = medicines.filter((m) => !byName.has(m.name));
      const toUpdate = medicines.filter((m) => byName.has(m.name) && !byName.get(m.name).name_en);
      const chunkSize = 15;
      for (let i = 0; i < toInsert.length; i += chunkSize) {
        const chunk = toInsert.slice(i, i + chunkSize);
        const placeholders = chunk.map(() => "(?, ?, ?, ?, ?, ?)").join(", ");
        const values = chunk.flatMap((m) => [m.name, m.name_en, m.category, m.color, m.use, m.how]);
        await env.DB.prepare(
          "INSERT INTO medicines (name, name_en, category, color, use, how) VALUES " + placeholders
        )
          .bind(...values)
          .run();
      }
      for (const m of toUpdate) {
        await env.DB.prepare("UPDATE medicines SET name_en = ? WHERE name = ?").bind(m.name_en, m.name).run();
      }
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}

app.get("/api/medicines", async (req, res) => {
  await setupDatabase();
  const { results } = await env.DB.prepare("SELECT * FROM medicines ORDER BY id").all();
  res.json(results);
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
