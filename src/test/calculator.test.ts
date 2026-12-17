import { describe, expect, it } from "vitest";
import { buildIllustration, isValidAmount } from "@/lib/calculator";

describe("Kwela calculator", () => {
  // Tests from the brief: amount, total interest, first quarter.
  it.each([
    [50, 12, 1.5],
    [100, 24, 3],
    [1000, 240, 30],
    [10000, 2400, 300],
    [300000, 72000, 9000],
  ])("US$%d earns US$%d in total and US$%d in the first quarter", (amount, total, firstQuarter) => {
    const result = buildIllustration(amount);
    expect(result.totalInterest).toBe(total);
    expect(result.rows[0]?.interest).toBe(firstQuarter);
    expect(result.rows).toHaveLength(12);
  });

  it("matches the US$100 worked example", () => {
    const { rows, totalMoneyBack } = buildIllustration(100);
    expect(rows.map((r) => r.interest)).toEqual([3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1]);
    expect(rows.filter((r) => r.capitalRepaid > 0).map((r) => r.capitalRepaid)).toEqual([
      33.33, 33.33, 33.34,
    ]);
    expect(rows[11]?.stillInvested).toBe(0);
    expect(totalMoneyBack).toBe(124);
  });

  it("applies 15% tax to interest only", () => {
    const result = buildIllustration(100, true);
    expect(result.totalInterest).toBe(20.4);
    expect(result.totalCapital).toBe(100);
    expect(result.totalMoneyBack).toBe(120.4);
  });

  it("enforces the minimum of US$50 for individuals and US$1,000 for companies", () => {
    expect(isValidAmount(49, "individual")).toBe(false);
    expect(isValidAmount(50, "individual")).toBe(true);
    expect(isValidAmount(999, "company")).toBe(false);
    expect(isValidAmount(1000, "company")).toBe(true);
    expect(isValidAmount(50.5, "individual")).toBe(false);
  });
});
