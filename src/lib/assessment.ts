// Indicative first-pass mapping of obligations. Thresholds mirror the ones used
// elsewhere on this site; review them whenever the law changes.

export type Staff = "none" | "1-2" | "3-4" | "5+";

export type Answers = {
  staff: Staff;
  turnover50m: boolean;
  personalData: boolean;
  governmentBids: boolean;
  designatedBusiness: boolean;
  financialServices: boolean;
  oilAndGas: boolean;
};

export type Obligation = { name: string; why: string };

export function assess(a: Answers): Obligation[] {
  const list: Obligation[] = [
    { name: "CAC annual returns", why: "Registered companies file every year." },
    { name: "Tax registration and returns (Nigeria Revenue Service)", why: "Registered companies need a tax ID and file returns, even where a relief or exemption applies." },
  ];
  const add = (when: boolean, name: string, why: string) => when && list.push({ name, why });

  add(true, "VAT (check whether you are exempt)", "VAT applies to most goods and services; qualifying small businesses are relieved of some duties.");
  add(a.staff !== "none", "PAYE deductions for employees", "Employers deduct and remit personal income tax from pay.");
  add(a.staff !== "none", "NSITF Employees' Compensation Scheme", "You employ staff.");
  add(a.staff === "3-4" || a.staff === "5+", "PENCOM Contributory Pension Scheme", "PenCom generally applies the scheme from three employees, although the 2014 Act refers to 15. Confirm your position.");
  add(a.staff !== "none" && (a.staff === "5+" || a.turnover50m), "Industrial Training Fund (ITF) contribution", "You have five or more employees, or turnover of ₦50 million or more.");
  add(a.personalData || a.staff !== "none", "Data protection (NDPA 2023 and GAID)", "You process personal data about customers or staff.");
  add(a.designatedBusiness, "SCUML registration", "Designated non-financial businesses and professions must register.");
  add(a.financialServices, "AML/CFT programme (CBN and NFIU)", "Financial services carry customer due diligence and reporting duties.");
  add(a.governmentBids, "BPP procurement requirements and compliance certificates", "You bid for government contracts.");
  add(a.oilAndGas, "NUPRC or NMDPRA permits and local content", "You operate in, or supply, the oil and gas sector.");
  return list;
}
