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
        <TabLink
          href="#how-to-apply"
          className={btnPrimary}
          onClick={() =>
            window.__lovableEvents?.track?.("project.apply_clicked", { location: "offer_strip" })
          }
        >
          How to apply
        </TabLink>
        <ProspectusButton location="offer_strip" />
      </>
    );
  if (stage === "closed")
    return (
      <>
        <TabLink href="#help" className={btnPrimary}>
          Contact your broker
        </TabLink>
        <TabLink href="#questions" className={btnOutline}>
          Questions
        </TabLink>
      </>
    );
  if (stage === "results")
    return (
      <TabLink href="#results" className={btnPrimary}>
        Read the allotment announcement
      </TabLink>
    );
  return (
    <>
      <a href={offer.links.finsec} target="_blank" rel="noreferrer" className={btnPrimary}>
        View on FINSEC
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
      <TabLink href="#help" className={btnOutline}>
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

      <div className="relative mx-auto w-full max-w-[1200px] px-5 py-12 md:px-8 md:py-16">
        <div className="max-w-[46rem]">
          <img
            src={kwelaLogo.url}
            alt="Kwela. Ride. Connect. Go."
            width={300}
            height={220}
            className="mb-6 h-16 w-auto rounded-xl bg-background p-2 shadow-soft md:absolute md:right-10 md:top-16 md:h-32 md:p-4"
          />
          <h2
            id="kwela-title"
            className="max-w-[22ch] font-bold text-3xl leading-tight tracking-wide text-primary md:text-[2.5rem]"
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
          <TabLink href="#risks" className={linkClass}>
            Read the key risks
          </TabLink>
        </p>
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
