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
      for (const m of medicines) {
        const exists = await env.DB.prepare("SELECT id FROM medicines WHERE name = ?").bind(m.name).first();
        if (!exists) {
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

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
