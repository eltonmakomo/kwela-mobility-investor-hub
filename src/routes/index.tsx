import type { ReactNode } from "react";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { createFileRoute, useHydrated } from "@tanstack/react-router";
import shareImage from "@/assets/kwela-share.jpg.asset.json";
import { AdvicePanel } from "@/components/kwela/AdvicePanel";
import { CalculatorSection } from "@/components/kwela/Calculator";
import { Documents, Videos } from "@/components/kwela/Documents";
import { Faq } from "@/components/kwela/Faq";
import { Help } from "@/components/kwela/Help";
import { HowToApply } from "@/components/kwela/HowToApply";
import { MobileActionBar } from "@/components/kwela/MobileActionBar";
import { News } from "@/components/kwela/News";
import { OfferStrip, SectionNav } from "@/components/kwela/OfferStrip";
import {
  AtAGlance,
  CapitalCompanies,
  HowItWorks,
  Suitability,
  WhatIsKwela,
} from "@/components/kwela/Overview";
import { Protections, Risks } from "@/components/kwela/Protection";
import { RequestDialogProvider } from "@/components/kwela/RequestDialog";
import {
  ClosedNote,
  ImportantInformation,
  Results,
  Tokenholders,
} from "@/components/kwela/StageSections";
import { QuestFooter } from "@/components/site/QuestFooter";
import { QuestHeaderAndHero } from "@/components/site/QuestHeader";
import {
  availableInvestorTabs,
  resolveInvestorTab,
  faqGroups,
  launchVideo,
  offer,
  stage as configuredStage,
  STAGES,
  type Stage,
} from "@/config/offer";

const TITLE = "Kwela Mobility Tokens | Quest Financial Services";
const DESCRIPTION =
  "Lend to Quest's Drive-to-Own programme from US$50. Fixed 12% a year, paid quarterly in US dollars. Capital at risk: read the Prospectus before you invest.";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  ),
};

const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: launchVideo.title,
  description: `${launchVideo.description}. Capital at risk. Read the Prospectus before you invest.`,
  thumbnailUrl: `https://i.ytimg.com/vi/${launchVideo.youtubeId}/maxresdefault.jpg`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${launchVideo.youtubeId}`,
  ...(launchVideo.uploadDate ? { uploadDate: launchVideo.uploadDate } : {}),
};

export const Route = createFileRoute("/")({
  // `?stage=closed|results|trading` previews another stage without editing the config.
  validateSearch: (search: Record<string, unknown>): { stage?: Stage; tab?: string } => {
    const value = search["stage"];
    return {
      ...(typeof value === "string" && (STAGES as readonly string[]).includes(value)
        ? { stage: value as Stage }
        : {}),
      ...(typeof search["tab"] === "string" ? { tab: search["tab"] } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      // The 1200×630 share image needs the page's final address, set as `siteUrl` in the config.
      ...(offer.siteUrl
        ? [
            { property: "og:image", content: `${offer.siteUrl}${shareImage.url}` },
            { name: "twitter:image", content: `${offer.siteUrl}${shareImage.url}` },
          ]
        : []),
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(videoJsonLd) },
    ],
  }),
  component: KwelaInvestorPage,
});

function KwelaInvestorPage() {
  const search = Route.useSearch();
  const stage: Stage = search.stage ?? configuredStage;

  const navigate = Route.useNavigate();
  const hydrated = useHydrated();
  const activeTab = resolveInvestorTab(search.tab, stage);
  const panels: Record<string, ReactNode> = {
    overview: (
      <>
        <AtAGlance />
        <WhatIsKwela />
        {stage === "closed" || stage === "results" ? <ClosedNote /> : null}
      </>
    ),
    companies: <CapitalCompanies />,
    "how-it-works": (
      <>
        <HowItWorks />
        <Suitability />
      </>
    ),
    calculator: <CalculatorSection />,
    risks: (
      <>
        <Protections />
        <Risks />
      </>
    ),
    "how-to-apply": <HowToApply />,
    documents: <Documents />,
    videos: activeTab === "videos" ? <Videos /> : null,
    questions: <Faq />,
    help: (
      <>
        <div className="mx-auto w-full max-w-[1200px] px-5 py-10 md:px-8">
          <AdvicePanel id="advice" />
        </div>
        <Help />
      </>
    ),
    news: <News />,
    results: <Results />,
    tokenholders: <Tokenholders />,
  };

  return (
    <RequestDialogProvider>
      <div className="pb-14 md:pb-0">
        <QuestHeaderAndHero />
        <main>
          <OfferStrip stage={stage} />
          <Tabs
            value={activeTab}
            onValueChange={(tab) => {
              void navigate({
                to: "/",
                search: (prev) => ({ ...prev, tab }),
                hash: "",
                resetScroll: false,
              });
            }}
          >
            <div data-testid={hydrated ? "investor-tabs-ready" : undefined}>
              <SectionNav stage={stage} />
            </div>
            {availableInvestorTabs(stage).map((tab) => (
              <TabsContent
                key={tab.id}
                value={tab.id}
                forceMount
                hidden={tab.id !== activeTab}
                className="investor-panel mt-0 h-[70vh] min-h-[360px] overflow-y-auto overscroll-contain data-[state=inactive]:hidden"
              >
                {panels[tab.id]}
              </TabsContent>
            ))}
          </Tabs>
          <ImportantInformation />
        </main>
        <QuestFooter />
      </div>
      <MobileActionBar stage={stage} />
    </RequestDialogProvider>
  );
}
