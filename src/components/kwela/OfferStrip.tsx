import { Download, ExternalLink } from "lucide-react";
import kwelaLogo from "@/assets/kwela-logo.webp.asset.json";
import { offer, stageStrip, type Stage } from "@/config/offer";
import { btnOutline, btnPrimary, linkClass, Tbc } from "./ui";

export function ProspectusButton({
  location,
  className = btnOutline,
}: {
  location: string;
  className?: string;
}) {
  return (
    <a
      href={offer.prospectus.url}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={() => window.__lovableEvents?.track?.("project.prospectus_downloaded", { location })}
    >
      <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
      Download the prospectus (PDF, {offer.prospectus.sizeLabel})
    </a>
  );
}

function StageButtons({ stage }: { stage: Stage }) {
  if (stage === "open")
    return (
      <>
        <a
          href="#how-to-apply"
          className={btnPrimary}
          onClick={() =>
            window.__lovableEvents?.track?.("project.apply_clicked", { location: "offer_strip" })
          }
        >
          How to apply
        </a>
        <ProspectusButton location="offer_strip" />
      </>
    );
  if (stage === "closed")
    return (
      <>
        <a href="#help" className={btnPrimary}>
          Contact your broker
        </a>
        <a href="#questions" className={btnOutline}>
          Questions
        </a>
      </>
    );
  if (stage === "results")
    return (
      <a href="#results" className={btnPrimary}>
        Read the allotment announcement
      </a>
    );
  return (
    <>
      <a href={offer.links.finsec} target="_blank" rel="noreferrer" className={btnPrimary}>
        View on FINSEC
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
      <a href="#help" className={btnOutline}>
        Tokenholder help
      </a>
    </>
  );
}

export function OfferStrip({ stage }: { stage: Stage }) {
  const strip = stageStrip[stage];
  return (
    <section aria-labelledby="kwela-title" className="bg-background">
      <div className="border-b border-border bg-tint">
        <div className="mx-auto flex w-full max-w-[1200px] items-start gap-x-3 px-5 py-3 md:px-8">
          <span
            className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-gold ring-2 ring-kwela-navy/20"
            aria-hidden="true"
          />
          <p className="font-semibold text-kwela-navy">
            <span className="sr-only">Status: </span>
            {strip.status} {strip.tbc ? <Tbc>{strip.tbc}</Tbc> : null}
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-5 py-10 md:px-8 md:py-14">
        <div className="max-w-[46rem]">
          <img
            src={kwelaLogo.url}
            alt="Kwela. Ride. Connect. Go."
            width={300}
            height={220}
            className="mb-4 h-20 w-auto"
          />
          <h2
            id="kwela-title"
            className="font-bold text-3xl leading-tight tracking-wide text-primary md:text-[2.5rem]"
          >
            Kwela Mobility Tokens
          </h2>
          <p className="mt-4 max-w-[36rem] text-lg md:text-xl">
            Lend to Quest's Drive-to-Own programme from US$50. Fixed interest of 12% a year, paid
            every quarter in US dollars.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <StageButtons stage={stage} />
          </div>
        </div>
        <p className="mt-8 max-w-[46rem] border-l-4 border-gold pl-4 text-[0.95rem] text-muted-foreground">
          Your capital is at risk; read the Prospectus before you invest.{" "}
          <a href="#risks" className={linkClass}>
            Read the key risks
          </a>
        </p>
      </div>
    </section>
  );
}

const navItems: { label: string; href: string; stages?: Stage[] }[] = [
  { label: "For tokenholders", href: "#tokenholders", stages: ["trading"] },
  { label: "Results", href: "#results", stages: ["results", "trading"] },
  { label: "Overview", href: "#offer" },
  { label: "Companies", href: "#companies" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Risks", href: "#risks" },
  { label: "How to apply", href: "#how-to-apply", stages: ["open"] },
  { label: "Documents", href: "#documents" },
  { label: "Questions", href: "#questions" },
];

export function SectionNav({ stage }: { stage: Stage }) {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-0 z-20 border-y border-border bg-background/95 backdrop-blur-sm"
    >
      <ul className="no-scrollbar mx-auto flex w-full max-w-[1200px] gap-1 overflow-x-auto px-3 md:px-6">
        {navItems
          .filter((i) => !i.stages || i.stages.includes(stage))
          .map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="flex min-h-12 items-center whitespace-nowrap px-3 text-[0.95rem] font-medium text-primary hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
      </ul>
    </nav>
  );
}
