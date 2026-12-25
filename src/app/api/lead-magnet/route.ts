import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { notifyNewLead, sendLeadMagnet } from "@/lib/notify";
import { readLead } from "@/lib/lead-request";
import { greetingName } from "@/lib/validation";

const TITLE = "SME Compliance Starter Kit";
const FILE_URL = "https://twinkleandblinks.com/downloads/sme-compliance-starter-kit.pdf";

export async function POST(request: NextRequest) {
  const parsed = await readLead(request, "lead-magnet");
  if ("response" in parsed) return parsed.response;
  const lead = { ...parsed.lead, message: `Lead magnet: ${TITLE}` };

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("leads").insert(lead);

    if (error) {
      console.error("Supabase insert error:", error.message);
      return NextResponse.json({ error: "Could not process your request." }, { status: 500 });
    }

    await Promise.allSettled([
      sendLeadMagnet(lead.email, greetingName(lead.name), TITLE, FILE_URL),
      notifyNewLead(lead),
    ]);

    return NextResponse.json({ ok: true, url: "/downloads/sme-compliance-starter-kit.pdf" });
  } catch (err) {
    console.error("Lead-magnet submission failed:", err);
    return NextResponse.json({ error: "Could not process your request." }, { status: 500 });
  }
}
