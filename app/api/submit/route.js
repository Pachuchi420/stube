import fs from "fs/promises";
import path from "path";
import { readJson, writeJson } from "@/lib";
export const dynamic = "force-dynamic";

const COLS = ["at", "name", "email", "interest", "freq", "price", "model", "spend", "wants"];
const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function POST(req) {
  const body = await req.json();
  const row = { ...body, at: new Date().toISOString() };

  const all = await readJson("responses.json", []);
  all.push(row);
  await writeJson("responses.json", all);

  // Also keep a plain CSV you can open in Excel / Numbers / Google Sheets
  const file = path.join(process.cwd(), "data", "responses.csv");
  let exists = true;
  try { await fs.access(file); } catch { exists = false; }
  const line = COLS.map((c) => esc(c === "wants" ? (row.wants || []).join("; ") : row[c])).join(",") + "\n";
  await fs.appendFile(file, (exists ? "" : "﻿" + COLS.join(",") + "\n") + line);

  return Response.json({ ok: true });
}
