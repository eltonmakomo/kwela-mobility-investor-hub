import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { offer } from "@/config/offer";

const SITE = "https://quest-fin.com";
const footerMenu = [
  { label: "Home", href: `${SITE}/home/` },
  { label: "About", href: `${SITE}/about/` },
  { label: "International Remittances", href: `${SITE}/international-remittances/` },
  { label: "Agency Banking", href: `${SITE}/agency-banking/` },
  { label: "Services", href: `${SITE}/our-services/` },
  { label: "Microfinance", href: `${SITE}/microfinance/` },
  { label: "Media", href: `${SITE}/media/` },
  { label: "Branches", href: `${SITE}/branches/` },
  { label: "Contact", href: `${SITE}/contact/` },
];
const social = [
  { label: "Quest on X", href: "https://x.com/Quest_Fin_Zim", Icon: Twitter },
  { label: "Quest on Facebook", href: "https://www.facebook.com/QuestBureau", Icon: Facebook },
  {
    label: "Quest on Instagram",
    href: "https://www.instagram.com/quest_financial_services_zim/",
    Icon: Instagram,
  },
  {
    label: "Quest on LinkedIn",
    href: "https://www.linkedin.com/in/quest-financial-services-zimbabwe-b40b55271/",
    Icon: Linkedin,
  },
];

/** Quest's existing footer, reproduced from the live site. */
export function QuestFooter() {
  return (
    <footer className="bg-background px-5 py-5 text-center text-sm text-muted-foreground">
      <div className="mx-auto max-w-[1200px]">
        <nav aria-label="Footer" className="pb-12 pt-8">
          <ul className="flex flex-wrap justify-center gap-x-9 gap-y-3 text-base text-foreground">
            {footerMenu.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="hover:text-quest-blue hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mb-3 flex justify-center gap-2">
          {social.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-quest-blue text-background hover:bg-kwela-navy"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="pb-7 pt-4 text-base text-foreground">
          <strong>Send Your Feedback</strong> :{" "}
          <a
            href="mailto:info@quest-fin.com"
            className="text-kwela-blue underline underline-offset-4"
          >
            info@quest-fin.com
          </a>
        </p>
        <div className="text-base">
          <a
            href={`${SITE}/wp-content/uploads/2025/10/Quest-Financial-Services-Privacy-Policy.pdf`}
            target="_blank"
            rel="noreferrer"
            className="mx-1 hover:underline"
          >
            Privacy Policy
          </a>
          <span aria-hidden="true"> | </span>
          <a
            href={`${SITE}/wp-content/uploads/2025/10/Quest-Financial-Services-Terms-and-Conditions.pdf`}
            target="_blank"
            rel="noreferrer"
            className="mx-1 hover:underline"
          >
            Terms &amp; Conditions
          </a>
        </div>
        <p className="mt-3 text-xs">
          © {offer.copyrightYear} Quest Financial. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
