import { NextRequest, NextResponse } from "next/server";
import { parseLead, type Lead } from "@/lib/validation";
import { clientKey, isRateLimited } from "@/lib/rate-limit";
import { isSameOrigin } from "@/lib/origin";

const MAX_BODY_CHARS = 20_000;

/** Rate-limits, size-checks and validates a lead-form POST. */
export async function readLead(
  request: NextRequest,
  bucket: string
): Promise<{ lead: Lead } | { response: NextResponse }> {
  const isJson = request.headers.get("content-type")?.toLowerCase().startsWith("application/json");
  if (!isJson || !isSameOrigin(request.headers)) {
    return { response: NextResponse.json({ error: "Request not allowed." }, { status: 403 }) };
  }

  const raw = await request.text().catch(() => "");
  let body: unknown = null;
  if (raw.length <= MAX_BODY_CHARS) {
    try {
      body = JSON.parse(raw);
    } catch {
      body = null;
    }
  }

  const result = parseLead(body);
  if (!result.ok) {
    if (result.spam) {
      // Logged so a real visitor caught by mistake can be traced.
      console.warn(`Honeypot triggered on ${bucket} form.`);
      // Tell automated spam it succeeded so it does not adapt.
      return { response: NextResponse.json({ ok: true }) };
    }
    return { response: NextResponse.json({ error: result.error }, { status: 400 }) };
  }

  // Only valid submissions count, so typos never lock a visitor out.
  if (isRateLimited(`${bucket}:${clientKey(request.headers)}`, 8)) return { response: tooMany() };
  return { lead: result.lead };
}

export function tooMany() {
  return NextResponse.json(
    { error: "Too many attempts. Please try again in a few minutes, or call us." },
    { status: 429, headers: { "Retry-After": "600" } }
  );
}
