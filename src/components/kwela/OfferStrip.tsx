import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TabLink } from "./TabLink";
import {
  Building2,
  Calculator,
  CircleHelp,
  Download,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  Newspaper,
  Play,
  ShieldCheck,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import kwelaLogo from "@/assets/kwela-logo.webp.asset.json";
import { availableInvestorTabs, offer, stageStrip, type Stage } from "@/config/offer";
import { btnGhostOnDark, btnOnDark, btnOutline, Tbc } from "./ui";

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
        <TabLink
          href="#how-to-apply"
          className={btnOnDark}
          onClick={() =>
            window.__lovableEvents?.track?.("project.apply_clicked", { location: "offer_strip" })
          }
        >
          How to apply
        </TabLink>
        <ProspectusButton location="offer_strip" className={btnGhostOnDark} />
      </>
    );
  if (stage === "closed")
    return (
      <>
        <TabLink href="#help" className={btnOnDark}>
          Contact your broker
        </TabLink>
        <TabLink href="#questions" className={btnGhostOnDark}>
          Questions
        </TabLink>
      </>
    );
  if (stage === "results")
    return (
      <TabLink href="#results" className={btnOnDark}>
        Read the allotment announcement
      </TabLink>
    );
  return (
    <>
      <a href={offer.links.finsec} target="_blank" rel="noreferrer" className={btnOnDark}>
        View on FINSEC
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
      <TabLink href="#help" className={btnGhostOnDark}>
        Tokenholder help
      </TabLink>
    </>
  );
}

export function OfferStrip({ stage }: { stage: Stage }) {
  const strip = stageStrip[stage];
  const [lead, ...rest] = strip.status.split(" · ");
  const detail = rest.join(" · ");
  return (
    <section aria-labelledby="kwela-title" className="investor-intro">
      <div className="status-band">
        <div className="mx-auto flex w-full max-w-[1200px] px-5 py-6 md:px-8">
          <p className="status-pill flex w-full flex-col items-start gap-2.5 rounded-2xl sm:flex-row sm:items-center sm:gap-3 sm:rounded-full">
            <span className="sr-only">Status: </span>
            <span className="inline-flex items-center gap-2.5">
              <span className="status-dot" aria-hidden="true" />
              <span className="font-semibold text-kwela-navy">{lead}</span>
            </span>
            {detail ? (
              <>
                <span className="status-divider hidden sm:block" aria-hidden="true" />
                <span className="text-kwela-navy/80">{detail}</span>
              </>
            ) : null}
            {strip.tbc ? <Tbc>{strip.tbc}</Tbc> : null}
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
        <div className="kwela-intro-card rounded-3xl border border-primary/15 p-6 sm:p-8 md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-12">
            <div className="min-w-0">
              <span className="mb-6 block h-1 w-16 rounded-full bg-gold" aria-hidden="true" />
              <h2
                id="kwela-title"
                className="font-bold text-3xl leading-tight tracking-wide text-background md:text-[2.5rem]"
              >
                Kwela Mobility Tokens
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-on-dark-muted md:text-xl">
                Lend to Quest's Drive-to-Own programme from US$50. Fixed interest of 12% a year,
                paid every quarter in US dollars.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <StageButtons stage={stage} />
              </div>
            </div>
            <div className="flex justify-start lg:justify-center">
              <div className="rounded-3xl border border-gold/40 bg-background p-5 shadow-soft lg:p-7">
                <img
                  src={kwelaLogo.url}
                  alt="Kwela. Ride. Connect. Go."
                  width={300}
                  height={220}
                  className="h-auto w-28 object-contain lg:w-40"
                />
              </div>
            </div>
          </div>
          <p className="mt-8 border-t border-background/20 pt-6 text-[0.95rem] leading-relaxed text-on-dark-muted">
            Your capital is at risk; read the Prospectus before you invest.{" "}
            <TabLink
              href="#risks"
              className="font-medium text-gold underline underline-offset-4 hover:text-background"
            >
              Read the key risks
            </TabLink>
          </p>
        </div>
      </div>
    </section>
  );
}

export function SectionNav({ stage }: { stage: Stage }) {
  const icons = {
    overview: LayoutDashboard,
    companies: Building2,
    "how-it-works": Workflow,
    calculator: Calculator,
    risks: ShieldCheck,
    "how-to-apply": ListChecks,
    documents: FileText,
    videos: Play,
    questions: CircleHelp,
    help: LifeBuoy,
    news: Newspaper,
    results: TrendingUp,
    tokenholders: Users,
  };
  return (
    <div className="investor-tab-shell">
      <TabsList
        aria-label="Investor information"
        className="mx-auto flex h-auto w-full max-w-[1320px] flex-nowrap justify-start gap-2 overflow-x-auto rounded-none bg-transparent px-5 py-5 md:px-8"
      >
        {availableInvestorTabs(stage).map((item) => {
          const Icon = icons[item.id as keyof typeof icons] ?? FileText;
          return (
            <TabsTrigger
              key={item.id}
              value={item.id}
              className="min-h-12 shrink-0 justify-start gap-1.5 rounded-xl border border-background/15 bg-background/5 px-3 py-2 text-xs text-background hover:bg-background/15 data-[state=active]:border-gold data-[state=active]:bg-gold data-[state=active]:text-kwela-navy data-[state=active]:shadow-none"
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </div>
  );
}
