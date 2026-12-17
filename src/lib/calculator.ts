// Kwela Mobility Tokens illustration calculator. Plain arithmetic, no outside library.
// Work in whole cents so every figure adds up exactly.

export type InvestorType = "individual" | "company";

export const MINIMUM_BY_TYPE: Record<InvestorType, number> = {
  individual: 50,
  company: 1000,
};

export const QUARTERLY_RATE = 0.03; // 12% a year, paid every quarter
export const TAX_RATE = 0.15; // applies to interest only, if it applies at all

export interface QuarterRow {
  quarter: number; // 1 to 12
  year: number; // 1 to 3
  interest: number;
  capitalRepaid: number;
  stillInvested: number; // after this quarter's capital repayment
}

export interface Illustration {
  amount: number;
  totalInterest: number;
  totalCapital: number;
  totalMoneyBack: number;
  rows: QuarterRow[];
}

export function isValidAmount(amount: number, type: InvestorType): boolean {
  return Number.isInteger(amount) && amount >= MINIMUM_BY_TYPE[type];
}

/**
 * Quarterly interest = amount × 3% × 1 in year 1, × 2/3 in year 2, × 1/3 in year 3.
 * Capital returns in three equal parts at the end of each year, with any rounding
 * cent in the last part.
 */
export function buildIllustration(amount: number, afterTax = false): Illustration {
  const amountCents = Math.round(amount * 100);
  const third = Math.floor(amountCents / 3);
  const rows: QuarterRow[] = [];
  let balance = amountCents;
  let interestTotal = 0;

  for (let q = 1; q <= 12; q++) {
    const yearIndex = Math.floor((q - 1) / 4); // 0, 1, 2
    const grossInterest = Math.round((amountCents * QUARTERLY_RATE * (3 - yearIndex)) / 3);
    const interest = afterTax
      ? grossInterest - Math.round(grossInterest * TAX_RATE)
      : grossInterest;
    let capitalRepaid = 0;
    if (q % 4 === 0) {
      capitalRepaid = q === 12 ? balance : third;
      balance -= capitalRepaid;
    }
    interestTotal += interest;
    rows.push({
      quarter: q,
      year: yearIndex + 1,
      interest: interest / 100,
      capitalRepaid: capitalRepaid / 100,
      stillInvested: balance / 100,
    });
  }

  return {
    amount: amountCents / 100,
    totalInterest: interestTotal / 100,
    totalCapital: amountCents / 100,
    totalMoneyBack: (amountCents + interestTotal) / 100,
    rows,
  };
}

export function formatUsd(value: number): string {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return `US$${value.toLocaleString("en-US", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
