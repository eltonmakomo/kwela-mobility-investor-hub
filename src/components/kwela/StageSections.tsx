import { importantInformation, offer, resultsItems, tokenholderItems } from "@/config/offer";
import { useRequestDialog } from "./RequestDialog";
import { btnOutline, ComingSoon, Section, SectionIntro, Tbc } from "./ui";

/** Shown once the Offer has closed. */
export function ClosedNote() {
  return (
    <Section tint>
      <SectionIntro
        label="Next steps"
        heading="What happens next"
        sentence="The Offer closed at 16:00 on Friday 8 January 2027, and applications are no longer accepted."
      />
      <ul className="max-w-[46rem] list-disc space-y-3 pl-6">
        <li>Corpserve Registrars checks each application against cleared money.</li>
        <li>
          Corpserve Nominees credits the Tokens to your investor account and you receive a holding
          statement.
        </li>
        <li>Money not allotted is returned within 7 days, unless you chose Phase 2.</li>
        <li>
          If less than US$50,000 is raised, the Offer does not go ahead, and all money is returned
          in full, without interest, within 7 days.
        </li>
        <li>Trading on FINSEC starts on 15 January 2027.</li>
      </ul>
    </Section>
  );
}

export function Results() {
  return (
    <Section id="results">
      <SectionIntro
        label="Results"
        heading="Allotment announcement"
        sentence="The results of the Phase 1 Offer."
      />
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {resultsItems.map((item) => (
          <div key={item} className="bg-background p-6">
            <dt className="font-semibold text-primary">{item}</dt>
            <dd className="mt-2">
              <Tbc />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Tokenholders() {
  const openRequest = useRequestDialog();
  return (
    <Section id="tokenholders" tint>
      <SectionIntro
        label="For tokenholders"
        heading="For tokenholders"
        sentence="Payment dates, notices and reports for people who hold Kwela Mobility Tokens."
      />
      <ul className="border-b border-border">
        {tokenholderItems.map((item) => (
          <li
            key={item}
            className="grid gap-2 border-t border-border py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            <span className="font-medium">{item}</span>
            <ComingSoon label="To be published" />
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-2xl bg-background p-6">
        <p className="font-semibold text-primary">Email or WhatsApp alerts</p>
        <p className="mt-1">Hear of each payment and notice without checking the site.</p>
        <button
          type="button"
          className={`${btnOutline} mt-4`}
          onClick={() => openRequest("alerts")}
        >
          Sign up for alerts
        </button>
      </div>
    </Section>
  );
}

export function ImportantInformation() {
  return (
    <section aria-labelledby="important-title" className="border-t border-border bg-tint py-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="max-w-[52rem]">
          <h2 id="important-title" className="text-lg font-semibold text-primary">
            Important information
          </h2>
          <p className="mt-3 text-[0.95rem] text-foreground">
            {importantInformation(offer.riskSection)}
          </p>
          <p className="mt-4 text-[0.95rem]">
            Complaints: see the Quest and InvestIQ procedures above. Corpserve Registrars handles
            complaints under the Prospectus.
          </p>
          <button
            type="button"
            className="mt-5 min-h-11 font-medium text-kwela-blue underline underline-offset-4"
            onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
          >
            Cookie settings
          </button>
        </div>
      </div>
    </section>
  );
}
