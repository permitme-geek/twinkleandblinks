import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { notifyNewLead, sendLeadMagnet } from "@/lib/notify";

const TITLE = "SME Compliance Starter Kit";
const FILE_URL = "https://twinkleandblinks.com/downloads/sme-compliance-starter-kit.pdf";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, company } = body as Record<string, unknown>;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return NextResponse.json({ error: "Name and a valid email are required." }, { status: 400 });
  }

  const lead = {
    name: name.trim(),
    email: email.trim(),
    company: typeof company === "string" && company.trim() ? company.trim() : null,
    message: `Lead magnet: ${TITLE}`,
  };

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("leads").insert(lead);

    if (error) {
      console.error("Supabase insert error:", error.message);
      return NextResponse.json({ error: "Could not process your request." }, { status: 500 });
    }

    await Promise.allSettled([
      sendLeadMagnet(lead.email, lead.name, TITLE, FILE_URL),
      notifyNewLead(lead),
    ]);

    return NextResponse.json({ ok: true, url: "/downloads/sme-compliance-starter-kit.pdf" });
  } catch (err) {
    console.error("Lead-magnet submission failed:", err);
    return NextResponse.json({ error: "Server is not configured correctly." }, { status: 500 });
  }
}
