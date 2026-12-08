import { readJson, writeJson } from "@/lib";
export const dynamic = "force-dynamic";
export async function POST() {
  const v = await readJson("visits.json", { count: 0 });
  v.count += 1;
  await writeJson("visits.json", v);
  return Response.json({ ok: true });
}
