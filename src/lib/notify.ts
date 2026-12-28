type NewLead = {
  name: string;
  email: string;
  company: string | null;
  message: string | null;
};

export async function notifyNewLead(lead: NewLead) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_NOTIFY_EMAIL;
  const from = process.env.LEADS_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !to) {
    console.warn("Resend not configured; skipping lead notification email.");
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: `New lead: ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
      text: [
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Company: ${lead.company || "-"}`,
        "",
        "Message:",
        lead.message || "(no message)",
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("Resend notification failed:", res.status, body);
  }
}

export async function sendLeadMagnet(to: string, name: string, title: string, url: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEADS_FROM_EMAIL || "onboarding@resend.dev";
  if (!apiKey) {
    console.warn("Resend not configured; skipping lead-magnet delivery email.");
    return false;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: `Your download: ${title}`,
      text: [
        `Hi ${name},`,
        "",
        `Thanks for your interest. Here is your copy of the ${title}:`,
        url,
        "",
        "It covers first-year obligations across CAC, tax and PAYE, NSITF, PENCOM, ITF, SCUML",
        "and data protection.",
        "",
        "If you'd like us to map your specific obligations, book a free consultation at",
        "https://twinkleandblinks.com/book",
        "",
        "Twinkle and Blink Services",
        "+234 806 313 3133 | info@twinkleandblinks.com",
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error("Resend lead-magnet delivery failed:", res.status, body);
  }
  return res.ok;
}
