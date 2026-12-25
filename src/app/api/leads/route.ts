import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { notifyNewLead } from "@/lib/notify";
import { readLead } from "@/lib/lead-request";

export async function POST(request: NextRequest) {
  const parsed = await readLead(request, "contact");
  if ("response" in parsed) return parsed.response;
  const { lead } = parsed;

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("leads").insert(lead);

    if (error) {
      console.error("Supabase insert error:", error.message);
      return NextResponse.json({ error: "Could not save your message." }, { status: 500 });
    }

    await notifyNewLead(lead).catch((err) =>
      console.error("Lead notification email failed:", err)
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead submission failed:", err);
    return NextResponse.json({ error: "Could not save your message." }, { status: 500 });
  }
}
