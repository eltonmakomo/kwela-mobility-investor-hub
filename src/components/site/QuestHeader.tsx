import { useState } from "react";
import { ChevronDown } from "lucide-react";
import logo from "@/assets/quest-logo-white.webp.asset.json";
import banner from "@/assets/quest-banner.webp.asset.json";
import car from "@/assets/kwela-car-large.webp.asset.json";
import { Flame } from "@/components/kwela/ui";
import { cn } from "@/lib/utils";

const SITE = "https://quest-fin.com";
const services = [
  { label: "International Remittances", href: `${SITE}/international-remittances/` },
  { label: "Agency Banking", href: `${SITE}/agency-banking/` },
  { label: "Microfinance", href: `${SITE}/microfinance/` },
  { label: "Travel & Insurance", href: `${SITE}/travel-insurance/` },
  { label: "Medical Aid Services", href: `${SITE}/medical-aid-services/` },
  { label: "Quest Visa card", href: "https://quest-financial.wixstudio.com/my-site-4" },
];
const menu = [
  { label: "Home", href: `${SITE}/home/` },
  { label: "About", href: `${SITE}/about/` },
  { label: "Services", href: "#", children: services },
  { label: "Investors", href: `${SITE}/investors/`, current: true },
  { label: "Media", href: `${SITE}/media/` },
  { label: "Branches", href: `${SITE}/branches/` },
];

/** Quest's existing header and banner, reproduced from the live site. Not part of the Kwela content. */
export function QuestHeaderAndHero() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <div className="relative bg-quest-blue lg:bg-background">
      {/* Banner artwork: desktop only, as on the live site */}
      <img
        src={banner.url}
        alt=""
        width={1440}
        height={693}
        className="absolute inset-0 hidden h-full w-full lg:block"
      />

      <header className="relative z-30">
        <div className="mx-auto flex h-[84px] w-full max-w-[1320px] items-center justify-between px-5 md:px-8">
          <a href={`${SITE}/`} className="shrink-0">
            <img
              src={logo.url}
              alt="Quest Financials Logo"
              width={360}
              height={317}
              className="h-14 w-auto md:h-[62px]"
            />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            <ul className="flex items-center gap-7 text-base text-quest-blue">
              {menu.map((item) =>
                item.children ? (
                  <li key={item.label} className="group relative">
                    <a
                      href={item.href}
                      aria-haspopup="true"
                      className="inline-flex items-center gap-1 py-2 hover:text-accent-foreground hover:underline"
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <ul className="invisible absolute left-0 top-full z-40 flex w-80 flex-col gap-3 rounded-lg bg-background p-6 opacity-0 shadow-soft transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a href={child.href} className="hover:underline">
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-current={item.current ? "page" : undefined}
                      className={cn("py-2 hover:underline", item.current && "font-semibold")}
                    >
                      {item.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
            <a
              href={`${SITE}/contact/`}
              className="rounded-xl border-2 border-quest-blue px-6 py-1 text-quest-blue hover:bg-quest-blue hover:text-background"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-controls="quest-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={cn(
                "h-0.5 w-7 bg-background transition-transform",
                open && "translate-y-2 rotate-45",
              )}
            />
            <span className={cn("h-0.5 w-7 bg-background", open && "opacity-0")} />
            <span
              className={cn(
                "h-0.5 w-7 bg-background transition-transform",
                open && "-translate-y-2 -rotate-45",
              )}
            />
          </button>
        </div>

        {open ? (
          <nav
            id="quest-mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full z-40 bg-background px-5 py-6 shadow-soft lg:hidden"
          >
            <ul className="flex flex-col gap-1 text-lg text-quest-blue">
              {menu.map((item) =>
                item.children ? (
                  <li key={item.label}>
                    <button
                      type="button"
                      className="flex min-h-12 w-full items-center justify-between"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((v) => !v)}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn("h-5 w-5", servicesOpen && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                    {servicesOpen ? (
                      <ul className="mb-2 ml-4 flex flex-col text-base">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a href={child.href} className="flex min-h-11 items-center">
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ) : (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-current={item.current ? "page" : undefined}
                      className={cn("flex min-h-12 items-center", item.current && "font-semibold")}
                    >
                      {item.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
            <a
              href={`${SITE}/contact/`}
              className="mt-4 inline-flex min-h-12 items-center rounded-xl border-2 border-quest-blue px-6 text-quest-blue"
            >
              Contact
            </a>
          </nav>
        ) : null}
      </header>

      <div className="relative z-10 mx-auto grid min-h-[300px] w-full max-w-[1320px] items-center gap-8 px-5 pb-14 pt-8 md:grid-cols-2 md:px-8 lg:min-h-[440px] lg:gap-12 lg:pb-20">
        <div className="min-w-0">
          <p className="inline-flex min-h-[39px] items-center gap-2 rounded-[23px] bg-background/20 px-4 py-1 text-sm text-background">
            <Flame />
            Investors
          </p>
          <h1 className="mt-3 max-w-[14ch] font-display text-[25px] leading-tight tracking-wide text-background md:text-[45px] [word-spacing:9px]">
            Driven by <span className="text-quest-yellow">discipline</span> and growth
          </h1>
        </div>
        <img
          src={car.url}
          alt="Kwela-branded vehicle at the programme launch"
          width={1080}
          height={720}
          fetchPriority="high"
          className="aspect-[3/2] w-full rounded-tr-[32px] rounded-br-[32px] object-cover"
        />
      </div>
    </div>
  );
}
