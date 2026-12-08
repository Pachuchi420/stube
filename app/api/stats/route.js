import { readJson } from "@/lib";
export const dynamic = "force-dynamic";
export async function GET() {
  const responses = await readJson("responses.json", []);
  const visits = (await readJson("visits.json", { count: 0 })).count;
  return Response.json({ responses, visits });
}
