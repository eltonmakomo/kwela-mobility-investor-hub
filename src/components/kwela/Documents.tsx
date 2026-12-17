import { TabLink } from "./TabLink";
import { useState, type ReactNode } from "react";
import { Download, ExternalLink, FileText, Play } from "lucide-react";
import thumb from "@/assets/launch-video-thumb.webp.asset.json";
import { launchVideo, offer, upcomingVideos } from "@/config/offer";
import { ProspectusButton } from "./OfferStrip";
import { useRequestDialog } from "./RequestDialog";
import {
  btnGhostOnDark,
  btnOnDark,
  btnOutline,
  ComingSoon,
  linkClass,
  Section,
  SectionIntro,
  Tbc,
} from "./ui";

interface DocRow {
  name: string;
  description: string;
  meta?: ReactNode;
  action: ReactNode;
}

function rows(): DocRow[] {
  const smallBtn =
    "inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-primary px-4 text-[0.95rem] font-semibold text-primary hover:bg-tint";
  return [
    {
      name: "Prospectus (full)",
      description: "legal offer document for the programme and Phase 1",
      meta: (
        <>
          PDF, {offer.prospectus.sizeLabel} · Version date:{" "}
          {offer.prospectusDate ?? <Tbc>date</Tbc>}
        </>
      ),
      action: (
        <a
          href={offer.prospectus.url}
          target="_blank"
          rel="noreferrer"
          className={smallBtn}
          onClick={() =>
            window.__lovableEvents?.track?.("project.prospectus_downloaded", {
              location: "documents_row",
            })
          }
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download<span className="sr-only"> the Prospectus</span>
        </a>
      ),
    },
    {
      name: "Application form",
      description: "investor subscription form",
      meta: offer.applicationForm ? <>PDF, {offer.applicationForm.sizeLabel}</> : undefined,
      action: offer.applicationForm ? (
        <a
          href={offer.applicationForm.url}
          target="_blank"
          rel="noreferrer"
          className={smallBtn}
          onClick={() =>
            window.__lovableEvents?.track?.("project.form_downloaded", {
              location: "documents_row",
            })
          }
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download<span className="sr-only"> the application form</span>
        </a>
      ) : (
        <ComingSoon />
      ),
    },
    {
      name: "Offer summary (English, Shona, Ndebele)",
      description: "key facts, how to apply, main risks",
      action: <ComingSoon />,
    },
    { name: "Two-minute risk summary", description: "printable", action: <ComingSoon /> },
    { name: "Quest financial statements", description: "", action: <Tbc>Board to decide</Tbc> },
    {
      name: "Press release, 11 December 2026",
      description: "launch announcement",
      action: (
        <TabLink href="#news" className={smallBtn}>
          Read on this page
        </TabLink>
      ),
    },
    {
      name: "FINSEC notice of the Offer and listing",
      description: "",
      action: offer.links.finsecNotice ? (
        <a href={offer.links.finsecNotice} target="_blank" rel="noreferrer" className={smallBtn}>
          Open <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <Tbc>link</Tbc>
      ),
    },
    {
      name: "Investor presentation",
      description: "slides from investor sessions",
      action: <ComingSoon />,
    },
    { name: "Tax note", description: "", action: <ComingSoon label="When received" /> },
    {
      name: "Complaints procedure",
      description: "Quest and InvestIQ",
      action: (
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span>
            Quest{" "}
            {offer.links.questComplaints ? (
              <a
                href={offer.links.questComplaints}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                procedure
              </a>
            ) : (
              <Tbc>link</Tbc>
            )}
          </span>
          <a
            href={offer.links.investiqComplaints}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            InvestIQ policy (PDF)
          </a>
        </span>
      ),
    },
  ];
}

export function Documents() {
  const openRequest = useRequestDialog();
  return (
    <Section id="documents">
      <SectionIntro
        label="Documents"
        heading="Documents"
        sentence="Read the Prospectus first; everything on this page is drawn from it."
      />

      <div className="grid overflow-hidden rounded-3xl bg-kwela-navy text-background md:grid-cols-12">
        <div className="flex items-center justify-center bg-background/5 p-8 md:col-span-4">
          <div className="flex aspect-[3/4] w-40 flex-col justify-between rounded-lg bg-background p-4 text-kwela-navy shadow-soft">
            <FileText className="h-8 w-8 text-kwela-sky" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Prospectus
              </p>
              <p className="mt-1 text-sm font-bold leading-snug">Kwela Mobility Tokens, Phase 1</p>
              <div className="mt-3 h-1 w-10 bg-gold" />
            </div>
          </div>
        </div>
        <div className="p-6 md:col-span-8 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold">
            Featured document
          </p>
          <h3 className="mt-2 font-bold text-2xl tracking-wide">Prospectus (full)</h3>
          <p className="mt-3 max-w-[36rem] text-on-dark-muted">
            Legal offer document for the programme and Phase 1. Read the whole Prospectus,
            especially the key risks in Section {offer.riskSection}, before you invest.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ProspectusButton location="documents_feature" className={btnOnDark} />
            <TabLink href="#offer" className={btnGhostOnDark}>
              Learn more
            </TabLink>
          </div>
        </div>
      </div>

      <h3 className="mt-12 text-lg font-semibold text-primary">Latest downloads</h3>
      <ul className="mt-3 border-b border-border">
        {rows().map((row) => (
          <li
            key={row.name}
            className="grid gap-3 border-t border-border py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            <div className="min-w-0">
              <p className="font-semibold">{row.name}</p>
              {row.description ? <p className="text-[0.95rem]">{row.description}</p> : null}
              {row.meta ? <p className="mt-0.5 text-sm text-muted-foreground">{row.meta}</p> : null}
            </div>
            <div>{row.action}</div>
          </li>
        ))}
      </ul>

      <div className="mt-10 rounded-2xl bg-tint p-6 md:p-8">
        <p className="max-w-[46rem]">
          <strong className="text-primary">View at our offices</strong>, Monday to Friday during
          business hours while the Offer is open: Quest, 6 Rochester Crescent, Alexandra Park, and
          InvestIQ, 123 Borrowdale Road, Gunhill. Available: Quest's constitutional documents,
          audited financial statements and latest management accounts; vehicle ownership and
          valuation documents; insurance policy; Quest Guarantee; other transaction documents.
        </p>
        <button
          type="button"
          className={`${btnOutline} mt-5`}
          onClick={() => openRequest("viewing")}
        >
          Book a time to view
        </button>
      </div>
    </Section>
  );
}

export function Videos() {
  const [playing, setPlaying] = useState(false);
  const riskLine = "Capital at risk. Read the Prospectus before you invest.";
  return (
    <Section id="videos" tint>
      <SectionIntro
        label="Videos"
        heading="Videos"
        sentence="Short films on what Kwela is, how to apply and why Quest is doing it."
      />
      <div className="grid gap-8 lg:grid-cols-12">
        <article className="lg:col-span-7">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-kwela-navy">
            {playing ? (
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${launchVideo.youtubeId}?autoplay=1&cc_load_policy=1&rel=0`}
                title={launchVideo.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                className="group absolute inset-0 h-full w-full"
                aria-label={`Play video: ${launchVideo.title}`}
                onClick={() => {
                  setPlaying(true);
                  window.__lovableEvents?.track?.("project.video_played", { video: "launch" });
                }}
              >
                <img
                  src={thumb.url}
                  alt=""
                  width={960}
                  height={540}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-kwela-navy/30">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-kwela-navy transition-transform group-hover:scale-105">
                    <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
                  </span>
                </span>
              </button>
            )}
          </div>
          <h3 className="mt-4 text-lg font-semibold text-primary">{launchVideo.title}</h3>
          <p>{launchVideo.description}</p>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            Length: <Tbc /> · Captions: <Tbc /> · Transcript: <ComingSoon />
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{riskLine}</p>
        </article>

        <ul className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {upcomingVideos.map((video) => (
            <li key={video.title} className="rounded-2xl border border-border bg-background p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-semibold text-primary">{video.title}</h3>
                <ComingSoon label={video.status} />
              </div>
              {video.length ? (
                <p className="mt-1 text-sm text-muted-foreground">{video.length}</p>
              ) : null}
              <p className="mt-2 text-sm text-muted-foreground">{riskLine}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
