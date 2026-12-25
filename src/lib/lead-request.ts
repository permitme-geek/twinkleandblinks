import { NextRequest, NextResponse } from "next/server";
import { parseLead, type Lead } from "@/lib/validation";
import { clientKey, isRateLimited } from "@/lib/rate-limit";

const MAX_BODY_CHARS = 20_000;

/** Rate-limits, size-checks and validates a lead-form POST. */
export async function readLead(
  request: NextRequest,
  bucket: string
): Promise<{ lead: Lead } | { response: NextResponse }> {
  if (isRateLimited(`${bucket}:${clientKey(request.headers)}`)) {
    return {
      response: NextResponse.json(
        { error: "Too many attempts. Please try again in a few minutes, or call us." },
        { status: 429, headers: { "Retry-After": "600" } }
      ),
    };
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
  if (result.ok) return { lead: result.lead };
  // Tell automated spam it succeeded so it does not adapt.
  if (result.spam) return { response: NextResponse.json({ ok: true }) };
  return { response: NextResponse.json({ error: result.error }, { status: 400 }) };
}
