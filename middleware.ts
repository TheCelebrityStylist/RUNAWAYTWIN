import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";

// Drop Radar heartbeat. The Base44 scheduler needs paid credits and GitHub's cron fires rarely,
// so page traffic (people and crawlers) nudges the radar. The 'tick' step is public and throttled
// server-side (one step per 10 minutes), so extra pings are harmless; this keeps them sparse too.
const TICK_URL = "https://app.runwaytwin.com/api/apps/69b1ecd54f5ff3779a3069a6/functions/dropRadar";
let lastPing = 0;

function heartbeat(event: NextFetchEvent) {
  const now = Date.now();
  if (now - lastPing < 5 * 60_000) return;
  lastPing = now;
  event.waitUntil(
    fetch(TICK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "tick" }),
      signal: AbortSignal.timeout(20_000),
    }).catch(() => undefined),
  );
}

export function middleware(req: NextRequest, event: NextFetchEvent) {
  // Case-sensitive legacy redirect: the old Base44 "/Blog" page. (next.config redirects match case-insensitively.)
  if (req.nextUrl.pathname === "/Blog") {
    const url = req.nextUrl.clone();
    url.pathname = "/blog";
    return NextResponse.redirect(url, 308);
  }
  if (req.method === "GET") heartbeat(event);
  return NextResponse.next();
}

// Pages only: no static files, images, API routes or Next internals.
export const config = { matcher: ["/((?!_next/|api/|clk/|.*\\.[a-z0-9]+$).*)"] };
