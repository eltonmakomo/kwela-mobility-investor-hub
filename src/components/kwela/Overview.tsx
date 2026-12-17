import { CarFront, Check, Landmark, X } from "lucide-react";
import carPhoto from "@/assets/kwela-car-large.webp.asset.json";
import {
  capitalCompanies,
  keyFacts,
  kwelaParagraphs,
  moneySteps,
  notFor,
  offer,
  phases,
  suits,
} from "@/config/offer";
import { cn } from "@/lib/utils";
import { Section, SectionIntro, Tbc } from "./ui";

export function AtAGlance() {
  return (
    <Section id="offer">
      <SectionIntro
        label="Overview"
        heading="The Offer at a glance"
        sentence="Eight facts to check before you read further."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-linear-to-br from-primary to-kwela-navy p-6 text-background shadow-soft md:p-8">
          <p className="font-bold text-4xl text-gold md:text-5xl">12%</p>
          <p className="mt-1 font-semibold">a year, fixed</p>
          <p className="mt-3 border-l-4 border-gold pl-3 text-[0.95rem] text-on-dark-muted">
            Your capital is at risk. You could lose some or all of your money.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-tint p-6 shadow-soft md:p-8">
          <p className="font-bold text-4xl text-primary md:text-5xl">US$50</p>
          <p className="mt-1 font-semibold">minimum for individuals</p>
          <p className="mt-3 text-[0.95rem] text-muted-foreground">
            US$1,000 for companies and institutions
          </p>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/10 p-6 shadow-soft md:p-8">
          <p className="font-bold text-4xl text-primary md:text-5xl">36 months</p>
          <p className="mt-1 font-semibold">until fully repaid</p>
          <p className="mt-3 text-[0.95rem] text-muted-foreground">
            One-third back at 12, 24 and 36 months
          </p>
        </div>
      </div>

      <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
        {keyFacts.map((fact) => (
          <div key={fact.label} className="border-t border-border py-5">
            <dt className="text-sm font-semibold uppercase tracking-wider text-kwela-blue">
              {fact.label}
            </dt>
            <dd className="mt-1.5 max-w-[34rem]">{fact.text}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 max-w-[46rem] text-[0.95rem] text-muted-foreground">
        Figures are from the Prospectus dated {offer.prospectusDate ?? <Tbc>date</Tbc>}. If anything
        on this page differs from the Prospectus, the Prospectus applies.
      </p>
    </Section>
  );
}

export function WhatIsKwela() {
  return (
    <Section id="kwela" tint>
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <SectionIntro
            label="The programme"
            heading="What is Kwela?"
            sentence="A Drive-to-Own programme for drivers, paid for by investors."
          />
          <div className="max-w-[40rem] space-y-5">
            {kwelaParagraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <figure>
            <img
              src={carPhoto.url}
              alt="A silver Kwela car with the Kwela logo on its bonnet, parked at the launch"
              width={1080}
              height={720}
              loading="lazy"
              className="w-full rounded-2xl object-cover shadow-soft"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              A Kwela car at the launch, 11 December 2026.
            </figcaption>
          </figure>
          <div className="mt-6 rounded-2xl border border-border bg-background p-6">
            <h3 className="text-lg font-semibold text-primary">What is tokenisation?</h3>
            <p className="mt-2">
              Your holding is recorded digitally on FINSEC's regulated token register instead of on
              paper. No cryptocurrency is used at any stage.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold text-primary">Programme timeline</h3>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase) => (
            <li
              key={phase.name}
              className={cn(
                "rounded-2xl border p-5",
                phase.current
                  ? "border-kwela-navy bg-kwela-navy text-background"
                  : "border-border bg-background",
              )}
            >
              <p
                className={cn(
                  "text-sm font-medium",
                  phase.current ? "text-gold" : "text-muted-foreground",
                )}
              >
                {phase.when}
              </p>
              <p className="mt-1 font-semibold">{phase.name}</p>
              <p className="font-bold text-xl">{phase.amount}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function CapitalCompanies() {
  return (
    <Section id="companies">
      <SectionIntro
        label="The companies"
        heading="Companies we are raising capital for"
        sentence="The Offer raises capital for Quest, whose wholly owned subsidiary holds title to the financed vehicles."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {capitalCompanies.map((company) => (
          <article
            key={company.name}
            className="company-card flex h-full flex-col rounded-2xl border border-border p-6 md:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-soft">
                {company.icon === "car" ? (
                  <CarFront className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Landmark className="h-6 w-6" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-wider text-kwela-blue">
                  {company.role}
                </p>
                <h3 className="mt-1 font-bold text-xl leading-snug text-primary">{company.name}</h3>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              {company.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {company.facts.map((fact) => (
                <div key={fact.label} className="rounded-xl bg-background p-4">
                  <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                  <dd className="mt-1 font-semibold text-kwela-navy">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-auto pt-6 text-sm text-muted-foreground">Source: {company.source}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionIntro
        label="How it works"
        heading="How your money works"
        sentence="Five steps from your application to your last repayment."
      />
      <ol className="grid gap-6 lg:grid-cols-5 lg:gap-0">
        {moneySteps.map((step, i) => (
          <li key={step.slice(0, 20)} className="relative flex gap-4 lg:block lg:pr-6">
            <div className="flex flex-col items-center lg:flex-row">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-lg font-bold text-kwela-navy">
                {i + 1}
              </span>
              {i < moneySteps.length - 1 ? (
                <span
                  className="w-px flex-1 bg-border lg:ml-3 lg:h-px lg:w-auto"
                  aria-hidden="true"
                />
              ) : null}
            </div>
            <p className="pb-2 lg:mt-4">{step}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Suitability() {
  return (
    <Section tint>
      <SectionIntro
        label="Is it for you?"
        heading="Who the Tokens may suit"
        sentence="Check both lists honestly before you go further."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background p-6 md:p-8">
          <h3 className="text-lg font-semibold text-primary">May suit you if you:</h3>
          <ul className="mt-4 space-y-3">
            {suits.map((s) => (
              <li key={s} className="flex gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-kwela-blue" aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-background p-6 md:p-8">
          <h3 className="text-lg font-semibold text-primary">Not for you if:</h3>
          <ul className="mt-4 space-y-3">
            {notFor.map((s) => (
              <li key={s} className="flex gap-3">
                <X className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
