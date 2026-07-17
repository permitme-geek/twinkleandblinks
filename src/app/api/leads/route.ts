import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { notifyNewLead } from "@/lib/notify";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, company, message } = body as Record<string, unknown>;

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
    message: typeof message === "string" && message.trim() ? message.trim() : null,
  };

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
    return NextResponse.json({ error: "Server is not configured correctly." }, { status: 500 });
  }
}
