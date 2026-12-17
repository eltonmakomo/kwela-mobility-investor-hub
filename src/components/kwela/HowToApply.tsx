import { TabLink } from "./TabLink";
import { useState, type ReactNode } from "react";
import { Check, Copy, Download, ShieldAlert } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { offer } from "@/config/offer";
import { useRequestDialog } from "./RequestDialog";
import { btnOutline, btnPrimary, ComingSoon, linkClass, Section, SectionIntro, Tbc } from "./ui";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-primary hover:bg-tint"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> {label}</span>
    </button>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="rounded-2xl border border-border bg-background p-6 md:p-8">
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-lg font-bold text-kwela-navy">
          {n}
        </span>
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
      </div>
      <div className="mt-4 space-y-3">{children}</div>
    </li>
  );
}

export function HowToApply() {
  const openRequest = useRequestDialog();
  return (
    <Section id="how-to-apply" tint>
      <SectionIntro
        label="Apply"
        heading="How to apply"
        sentence="Apply through C-TRADE or any approved FINSEC broker by 16:00 on Friday 8 January 2027. You can apply from anywhere in Zimbabwe, or from abroad."
      />

      <ol className="grid gap-6 lg:grid-cols-2">
        <Step n={1} title="Open or update your investor account">
          <p>
            Open or update your investor account on{" "}
            <a
              href={offer.links.ctrade}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
              onClick={() =>
                window.__lovableEvents?.track?.("project.apply_clicked", {
                  location: "ctrade_link",
                })
              }
            >
              C-TRADE
            </a>{" "}
            or with an approved FINSEC broker {offer.brokersList ?? <Tbc>list of brokers</Tbc>}.
          </p>
          <p>
            You need a certified copy of your national ID or passport and proof of address, and a US
            dollar bank account in your own name. You will also say where your money comes from and
            whether you are a politically exposed person.
          </p>
          <p>
            Companies also need a certificate of incorporation, constitution, board resolution and
            beneficial ownership details. If you already have an account, check that your details
            are up to date.
          </p>
          <p>
            <TabLink href="#advice" className={linkClass}>
              Not sure if Kwela Tokens suit you? Get advice first
            </TabLink>
          </p>
        </Step>

        <Step n={2} title="Complete the application form">
          <p>
            Choose your pool: Retail and Diaspora (from US$50) or Corporate and Institutional (from
            US$1,000). Enter the amount, then choose whether money not allotted is rolled into Phase
            2 or returned.
          </p>
          <p>
            Individuals also complete an appropriateness questionnaire and sign a risk
            acknowledgement. Submit through C-TRADE or your broker.
          </p>
          {offer.applicationForm ? (
            <a
              href={offer.applicationForm.url}
              target="_blank"
              rel="noreferrer"
              className={btnPrimary}
              onClick={() =>
                window.__lovableEvents?.track?.("project.form_downloaded", {
                  location: "how_to_apply",
                })
              }
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Download the application form (PDF, {offer.applicationForm.sizeLabel})
            </a>
          ) : (
            <p className="flex flex-wrap items-center gap-2 rounded-xl bg-tint p-4">
              <span className="font-semibold text-primary">
                Download the application form (PDF)
              </span>
              <ComingSoon />
            </p>
          )}
        </Step>

        <Step n={3} title="Pay in US dollars">
          <p>
            Pay in US dollars from a bank account in your own name to the escrow account below,
            quoting your application reference. No cash, cheques or payments from another person's
            account.
          </p>
          <p>
            Send proof of payment through C-TRADE or your broker. Make sure it arrives before the
            Offer closes {offer.lastSafePaymentDate ?? <Tbc>last safe payment date</Tbc>}.
          </p>
        </Step>

        <Step n={4} title="Receive your Tokens">
          <p>
            Corpserve Registrars checks each application against cleared money. Corpserve Nominees
            credits the Tokens to your investor account and you receive a holding statement.
          </p>
          <p>Money not allotted is returned within 7 days, unless you chose Phase 2.</p>
        </Step>
      </ol>

      <p className="mt-8 rounded-2xl bg-gold p-5 text-lg font-semibold text-kwela-navy">
        Once you have paid, your application cannot be withdrawn or changed.
      </p>

      <div className="mt-8 overflow-hidden rounded-2xl border border-kwela-navy">
        <div className="bg-background p-6 md:p-8">
          <h3 className="text-xl font-semibold text-primary">Payment details</h3>
          <dl className="mt-4">
            {offer.payment.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border py-3"
              >
                <div className="min-w-0">
                  <dt className="text-sm text-muted-foreground">{row.label}</dt>
                  <dd className="break-words text-lg font-semibold">{row.value}</dd>
                </div>
                {row.copy ? (
                  <CopyButton value={row.copyValue ?? row.value} label={row.label} />
                ) : null}
              </div>
            ))}
          </dl>
        </div>
        <div className="flex gap-4 bg-kwela-navy p-6 text-background md:p-8">
          <ShieldAlert className="mt-0.5 h-7 w-7 shrink-0 text-gold" aria-hidden="true" />
          <p>
            <strong>Check before you pay.</strong> Quest, InvestIQ and Corpserve will never send you
            new bank details by WhatsApp, SMS or email. Call InvestIQ on{" "}
            <a href="tel:+263242720153" className="font-semibold underline underline-offset-4">
              +263 242 720153
            </a>{" "}
            or your broker to confirm these details before you transfer any money.
          </p>
        </div>
      </div>

      <p className="mt-4">
        <a href={offer.subscribeGuide.url} target="_blank" rel="noreferrer" className={linkClass}>
          Open the one-page "How to subscribe" guide (image)
        </a>
      </p>

      <Accordion
        type="multiple"
        className="mt-8 rounded-2xl border border-border bg-background px-6"
      >
        <AccordionItem value="abroad">
          <AccordionTrigger className="min-h-14 text-lg font-semibold text-primary">
            Zimbabweans abroad
          </AccordionTrigger>
          <AccordionContent className="max-w-[46rem] text-base">
            You can apply once you pass the identity checks, as long as you follow Zimbabwe's
            exchange control rules and the laws of the country where you live. Payments from abroad
            go through the intermediary bank above, and your bank may charge fees. If tax for
            non-residents applies, it will be deducted from your interest.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="companies" className="border-b-0">
          <AccordionTrigger className="min-h-14 text-lg font-semibold text-primary">
            Companies, funds and institutions
          </AccordionTrigger>
          <AccordionContent className="max-w-[46rem] text-base">
            <p>
              Apply in the Corporate and Institutional Pool, from US$1,000. You will also need your
              certificate of incorporation and constitution, a board resolution naming who may sign,
              and details of your beneficial owners.
            </p>
            <button
              type="button"
              className={`${btnOutline} mt-4`}
              onClick={() => openRequest("briefing")}
            >
              Book a briefing with the Kwela team
            </button>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Section>
  );
}
