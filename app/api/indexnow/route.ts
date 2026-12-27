// Tells Bing/Yandex (IndexNow) about the evergreen guide pages. Only ever submits our own URLs, so it is safe to leave public.
import { STYLE_TYPES } from "@/lib/styleTypes";
import { DUPES } from "@/lib/dupes";
import { TOOLS } from "@/lib/tools";

export const dynamic = "force-dynamic";
const BASE = "https://runwaytwin.com";
const KEY = "0b9e6e13bf2b171e2094ac3fb78a4661";

export async function GET() {
  const urlList = [
    `${BASE}/`, ...TOOLS.map((t) => `${BASE}/${t.slug}`),
    `${BASE}/outfit-generator`, `${BASE}/style-quiz`, `${BASE}/style-types`, `${BASE}/dupes`,
    ...STYLE_TYPES.map((s) => `${BASE}/style-types/${s.slug}`),
    ...DUPES.map((d) => `${BASE}/dupes/${d.slug}`),
  ];
  try {
    const r = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: "runwaytwin.com", key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(15_000),
    });
    return Response.json({ ok: r.ok, status: r.status, submitted: urlList.length });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 502 });
  }
}
