import {
  BookOpen,
  Car,
  HandCoins,
  KeyRound,
  Landmark,
  PiggyBank,
  Scale,
  Umbrella,
  type LucideIcon,
} from "lucide-react";
import { offer, protections, risks } from "@/config/offer";
import { Section, SectionIntro } from "./ui";

const icons: Record<(typeof protections)[number]["icon"], LucideIcon> = {
  car: Car,
  reserve: PiggyBank,
  account: Landmark,
  guarantee: HandCoins,
  book: BookOpen,
  insurance: Umbrella,
  stake: KeyRound,
  liable: Scale,
};

export function Protections() {
  return (
    <Section tint>
      <SectionIntro
        label="Protection"
        heading="How you are protected"
        sentence="Eight measures stand between a missed driver payment and your money."
      />
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {protections.map((p) => {
          const Icon = icons[p.icon];
          return (
            <li key={p.title}>
              <Icon className="h-8 w-8 text-kwela-sky" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-primary">{p.title}</h3>
              <p className="mt-1 text-[0.95rem]">{p.text}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-10 rounded-2xl border border-border border-l-4 border-l-gold bg-background p-5 text-lg font-semibold text-kwela-navy">
        None of these removes the risk of loss. No bank or third party guarantees the Tokens.
      </p>
    </Section>
  );
}

export function Risks() {
  return (
    <Section id="risks">
      <div className="rounded-3xl bg-kwela-navy p-6 text-background md:p-12">
        <SectionIntro
          dark
          label="Risks"
          heading="Read this before you invest"
          sentence="Estimated reading time: 2 minutes."
        />
        <ol className="grid gap-x-12 md:grid-cols-2">
          {risks.map((risk, i) => (
            <li key={risk.title} className="flex gap-4 border-t border-background/20 py-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-kwela-navy">
                {i + 1}
              </span>
              <p>
                <strong className="font-semibold">{risk.title}</strong>{" "}
                <span className="text-on-dark-muted">{risk.text}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <a
            href={offer.prospectus.url}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-background underline underline-offset-4 hover:text-gold"
            onClick={() =>
              window.__lovableEvents?.track?.("project.prospectus_downloaded", {
                location: "risks",
              })
            }
          >
            Read section {offer.riskSection} of the Prospectus for every risk and how each is
            managed.
          </a>
        </p>
      </div>
    </Section>
  );
}
