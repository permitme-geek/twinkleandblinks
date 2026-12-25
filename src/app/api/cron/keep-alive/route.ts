import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

// Lightweight scheduled ping to keep the free-tier Supabase project from pausing.
// The daily GitHub Actions workflow pings Supabase directly; this route is an
// optional equivalent for a hosted cron. Read-only.
export async function GET(request: NextRequest) {
  // If a CRON_SECRET is configured, only allow Vercel Cron (which sends it).
  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = request.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    const supabase = getSupabaseAdmin();
    // Cheapest possible query: HEAD count, returns no rows.
    const { error } = await supabase
      .from("leads")
      .select("id", { count: "exact", head: true });

    if (error) {
      console.error("Keep-alive query error:", error.message);
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true, pinged: new Date().toISOString() });
  } catch (err) {
    console.error("Keep-alive failed:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
