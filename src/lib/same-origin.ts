import { NextRequest, NextResponse } from "next/server";

/** Reject cross-site mutating requests. */
export function assertSameOrigin(req: NextRequest): NextResponse | null {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") {
    return null;
  }

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return null;

  try {
    if (new URL(origin).host === host) return null;
  } catch {
    /* reject */
  }

  return NextResponse.json({ error: "forbidden" }, { status: 403 });
}
