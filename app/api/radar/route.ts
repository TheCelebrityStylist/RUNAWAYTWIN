// Daily Drop Radar run, triggered by Vercel Cron (see vercel.json). Approved by Elke on 16 Dec 2026.
// The 'daily' step is public and throttled server-side (at most once per 10 hours: one news search + up to 4 breakdowns,
// no product fetching), so this route needs no secret. Base44 keeps working after we stop waiting.
export const dynamic = "force-dynamic";

const RADAR = "https://app.runwaytwin.com/api/apps/69b1ecd54f5ff3779a3069a6/functions/dropRadar";

export async function GET() {
  let status = "sent";
  try {
    const r = await fetch(RADAR, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "daily" }),
      signal: AbortSignal.timeout(15_000),
    });
    status = `${r.status} ${(await r.text()).slice(0, 200)}`;
  } catch {
    status = "running";
  }
  return Response.json({ ok: true, status });
}
