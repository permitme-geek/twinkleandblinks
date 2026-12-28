// Shared validation for the public lead forms. Pure functions so they can be unit tested.

export const LIMITS = { name: 100, email: 254, company: 150, message: 4000 } as const;

// Hidden form field that people never see; automated form fillers tend to complete it.
export const HONEYPOT_FIELD = "tb_check";  // deliberately meaningless, so autofill ignores it

export type Lead = {
  name: string;
  email: string;
  company: string | null;
  message: string | null;
};

export type ParseResult =
  | { ok: true; lead: Lead }
  | { ok: false; spam: true }
  | { ok: false; spam: false; error: string };

const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;

function singleLine(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").replace(/\s+/g, " ").trim();
}

export function parseLead(body: unknown): ParseResult {
  const fail = (error: string): ParseResult => ({ ok: false, spam: false, error });
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail("Invalid request body.");

  const input = body as Record<string, unknown>;
  if (singleLine(input[HONEYPOT_FIELD])) return { ok: false, spam: true };

  const name = singleLine(input.name);
  const email = singleLine(input.email);
  const company = singleLine(input.company);
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (!name) return fail("Please enter your name.");
  if (!EMAIL.test(email) || email.length > LIMITS.email) return fail("Please enter a valid email address.");
  if (name.length > LIMITS.name) return fail("That name is too long.");
  if (company.length > LIMITS.company) return fail("That company name is too long.");
  if (message.length > LIMITS.message) return fail(`Please keep your message under ${LIMITS.message} characters.`);

  return { ok: true, lead: { name, email, company: company || null, message: message || null } };
}

/**
 * The starter-kit email goes to an address the sender chooses, so a visitor-supplied
 * name must not be able to carry a link or a sales pitch into someone else's inbox.
 */
export function greetingName(name: string): string {
  const first = name.split(" ")[0] ?? "";
  return /^[\p{L}\p{M}'’-]{1,40}$/u.test(first) ? first : "there";
}
