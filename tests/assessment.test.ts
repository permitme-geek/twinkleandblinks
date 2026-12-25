import { test } from "node:test";
import assert from "node:assert/strict";
import { assess, type Answers } from "../src/lib/assessment.ts";

const none: Answers = {
  staff: "none", turnover50m: false, personalData: false, governmentBids: false,
  designatedBusiness: false, financialServices: false, oilAndGas: false,
};
const names = (a: Partial<Answers>) => assess({ ...none, ...a }).map((o) => o.name).join("|");

test("every company gets CAC and tax only", () => assert.equal(assess(none).length, 2));
test("employer thresholds", () => {
  assert.match(names({ staff: "1-2" }), /NSITF/);
  assert.doesNotMatch(names({ staff: "1-2" }), /PENCOM|ITF\)/);
  assert.match(names({ staff: "3-4" }), /PENCOM/);
  assert.doesNotMatch(names({ staff: "3-4" }), /ITF\)/);
  assert.match(names({ staff: "5+" }), /ITF\)/);
  assert.match(names({ turnover50m: true }), /ITF\)/);
});
