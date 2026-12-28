/** Browsers send Origin on POSTs; reject ones coming from another site. */
export function isSameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  if (!origin) return true; // non-browser clients
  try {
    return new URL(origin).host === (headers.get("x-forwarded-host") || headers.get("host"));
  } catch {
    return false;
  }
}
