import { test } from "node:test";
import assert from "node:assert/strict";
import { greetingName, parseLead } from "../src/lib/validation.ts";
import { isRateLimited } from "../src/lib/rate-limit.ts";

const good = { name: "Ada Obi", email: "ada@example.com" };

test("accepts a valid lead and normalises empty fields", () => {
  assert.deepEqual(parseLead({ ...good, company: "  " }), {
    ok: true,
    lead: { name: "Ada Obi", email: "ada@example.com", company: null, message: null },
  });
});

test("rejects bad input", () => {
  for (const body of [null, [], { ...good, email: "nope" }, { ...good, name: "" }, { ...good, message: "x".repeat(4001) }]) {
    assert.equal(parseLead(body).ok, false);
  }
});

test("strips line breaks from single-line fields", () => {
  const r = parseLead({ ...good, name: "Ada\r\nBcc: x@y.com" });
  assert.ok(r.ok && !/[\r\n]/.test(r.lead.name));
});

test("flags the honeypot as spam", () => {
  assert.deepEqual(parseLead({ ...good, website: "http://spam" }), { ok: false, spam: true });
});

test("never greets with a link", () => {
  assert.equal(greetingName("Ada Obi"), "Ada");
  assert.equal(greetingName("http://evil.example click"), "there");
  assert.equal(greetingName("evil.com"), "there");
});

test("rate limit blocks after the limit and then recovers", () => {
  for (let i = 0; i < 5; i++) assert.equal(isRateLimited("k", 5, 1000, i), false);
  assert.equal(isRateLimited("k", 5, 1000, 10), true);
  assert.equal(isRateLimited("k", 5, 1000, 2000), false);
});
