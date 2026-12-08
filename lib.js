import fs from "fs/promises";
import path from "path";
const dir = path.join(process.cwd(), "data");
export async function readJson(name, fallback) {
  try { return JSON.parse(await fs.readFile(path.join(dir, name), "utf8")); } catch { return fallback; }
}
export async function writeJson(name, data) {
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), JSON.stringify(data, null, 2));
}
