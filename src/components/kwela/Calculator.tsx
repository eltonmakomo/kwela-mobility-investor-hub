import { useRef, useState } from "react";
import { exampleTable } from "@/config/offer";
import {
  buildIllustration,
  formatUsd,
  isValidAmount,
  MINIMUM_BY_TYPE,
  type InvestorType,
} from "@/lib/calculator";
import { cn } from "@/lib/utils";
import { Section, SectionIntro } from "./ui";

const about = (n: number) => `about ${formatUsd(n)}`;

export function CalculatorSection() {
  const [raw, setRaw] = useState("100");
  const [type, setType] = useState<InvestorType>("individual");
  const [afterTax, setAfterTax] = useState(false);
  const tracked = useRef(false);

  const amount = /^\d+$/.test(raw.trim()) ? Number(raw.trim()) : Number.NaN;
  const valid = isValidAmount(amount, type) && amount <= 100_000_000;
  const result = valid ? buildIllustration(amount, afterTax) : null;

  function used() {
    if (tracked.current) return;
    tracked.current = true;
    window.__lovableEvents?.track?.("project.calculator_used", {});
  }

  return (
    <Section id="calculator">
      <SectionIntro
        label="Returns"
        heading="What US$100 earns"
        sentence="Because one-third of your money comes back each year, the quarterly interest falls as the amount invested falls."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-left text-sm sm:text-[0.95rem] [&_td]:px-2 [&_th]:px-2 sm:[&_td]:px-3 sm:[&_th]:px-3">
              <caption className="sr-only">Worked example for US$100</caption>
              <thead className="bg-tint text-primary">
                <tr>
                  <th scope="col" className="p-3 font-semibold">
                    Year
                  </th>
                  <th scope="col" className="p-3 font-semibold">
                    Interest each quarter
                  </th>
                  <th scope="col" className="p-3 font-semibold">
                    Capital repaid at year end
                  </th>
                  <th scope="col" className="p-3 font-semibold">
                    Interest for the year
                  </th>
                </tr>
              </thead>
              <tbody>
                {exampleTable.map((row) => (
                  <tr key={row.year} className="border-t border-border">
                    <th scope="row" className="p-3 font-medium">
                      {row.year}
                    </th>
                    <td className="p-3">{row.quarterly}</td>
                    <td className="p-3">{row.capital}</td>
                    <td className="p-3">{row.interest}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-gold font-semibold">
                  <th scope="row" className="p-3">
                    Total
                  </th>
                  <td className="p-3" />
                  <td className="p-3">US$100.00</td>
                  <td className="p-3">US$24.00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.95rem] text-muted-foreground">
            Before tax, for illustration. Quarterly amounts vary slightly with the number of days in
            each quarter. US$1,000 earns US$240 over the three years.
          </p>
        </div>

        <div className="min-w-0 rounded-2xl bg-tint p-6 md:p-8 lg:col-span-7">
          <h3 className="text-xl font-semibold text-primary">Calculator</h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-amount" className="font-medium">
                Amount in US dollars
              </label>
              <div className="mt-2 flex items-center rounded-xl border border-input bg-background focus-within:ring-3 focus-within:ring-ring">
                <span className="pl-4 font-medium text-muted-foreground" aria-hidden="true">
                  US$
                </span>
                <input
                  id="calc-amount"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={raw}
                  aria-describedby="calc-help"
                  aria-invalid={!valid}
                  onChange={(e) => {
                    setRaw(e.target.value.replace(/[^\d]/g, "").slice(0, 9));
                    used();
                  }}
                  className="h-12 w-full rounded-xl bg-transparent px-2 text-lg font-semibold outline-hidden"
                />
              </div>
              <p id="calc-help" className="mt-1.5 text-sm text-muted-foreground">
                Whole dollars only.
              </p>
            </div>

            <fieldset>
              <legend className="font-medium">Investor type</legend>
              <div className="mt-2 grid gap-2">
                {(
                  [
                    ["individual", "Individual, minimum US$50"],
                    ["company", "Company or institution, minimum US$1,000"],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={cn(
                      "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border bg-background px-4 py-2",
                      type === value ? "border-primary" : "border-input",
                    )}
                  >
                    <input
                      type="radio"
                      name="calc-type"
                      value={value}
                      checked={type === value}
                      onChange={() => {
                        setType(value);
                        used();
                      }}
                      className="h-5 w-5 accent-primary"
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <label className="mt-5 flex min-h-12 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              role="switch"
              checked={afterTax}
              onChange={(e) => {
                setAfterTax(e.target.checked);
                used();
              }}
              className="h-5 w-5 accent-primary"
            />
            <span>Show amounts after 15% tax, if it applies</span>
          </label>

          <div aria-live="polite" className="mt-6">
            {result ? (
              <>
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-background p-5">
                    <dt className="text-sm font-medium text-muted-foreground">
                      Total interest{afterTax ? " after tax" : ""}
                    </dt>
                    <dd
                      data-testid="calc-total-interest"
                      className="mt-1 text-2xl font-bold text-primary"
                    >
                      {about(result.totalInterest)}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-background p-5">
                    <dt className="text-sm font-medium text-muted-foreground">Total money back</dt>
                    <dd
                      data-testid="calc-total-back"
                      className="mt-1 text-2xl font-bold text-primary"
                    >
                      {about(result.totalMoneyBack)}
                    </dd>
                  </div>
                </dl>

                <details className="mt-5 rounded-xl bg-background">
                  <summary className="flex min-h-12 cursor-pointer items-center px-5 font-medium text-primary">
                    See the 12-quarter schedule
                  </summary>
                  <div className="overflow-x-auto px-2 pb-3">
                    <table className="w-full min-w-[400px] text-left text-[0.95rem]">
                      <caption className="sr-only">
                        Schedule of payments over 12 quarters, figures are approximate
                      </caption>
                      <thead>
                        <tr className="text-muted-foreground">
                          <th scope="col" className="p-2.5 font-medium">
                            Quarter
                          </th>
                          <th scope="col" className="p-2.5 font-medium">
                            Interest (about)
                          </th>
                          <th scope="col" className="p-2.5 font-medium">
                            Capital repaid
                          </th>
                          <th scope="col" className="p-2.5 font-medium">
                            Still invested
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.rows.map((row) => (
                          <tr key={row.quarter} className="border-t border-border">
                            <th scope="row" className="p-2.5 font-medium">
                              {row.quarter}
                            </th>
                            <td className="p-2.5">{formatUsd(row.interest)}</td>
                            <td className="p-2.5">
                              {row.capitalRepaid ? formatUsd(row.capitalRepaid) : "–"}
                            </td>
                            <td className="p-2.5">{formatUsd(row.stillInvested)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              </>
            ) : (
              <p
                role="alert"
                className="rounded-xl border border-kwela-navy/30 bg-background p-4 font-medium text-kwela-navy"
              >
                The minimum is US${MINIMUM_BY_TYPE.individual} for individuals and US$
                {MINIMUM_BY_TYPE.company.toLocaleString("en-US")} for companies.
              </p>
            )}
            <p className="mt-4 text-[0.95rem] text-muted-foreground">
              Illustration only. Actual payments depend on the Issue Date, the days in each quarter,
              tax, and Quest meeting its obligations. Your capital is at risk.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
