import {
  CalendarClock,
  ExternalLink,
  GraduationCap,
  MessageCircle,
  Phone,
  UserPlus,
} from "lucide-react";
import { offer } from "@/config/offer";
import { linkClass, Tbc } from "./ui";

const investiqClick = (target: string) => () =>
  window.__lovableEvents?.track?.("project.investiq_clicked", { target });

/** Reusable advice panel: after the risks, in Help, and linked from step 1 and the phone action bar. */
export function AdvicePanel({ id }: { id?: string }) {
  const item = "flex min-h-11 items-center gap-3";
  const icon = "h-5 w-5 shrink-0 text-kwela-sky";
  return (
    <aside
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className="rounded-3xl border border-border bg-background p-6 shadow-soft md:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h3 id={id ? `${id}-title` : undefined} className="text-2xl font-semibold text-primary">
            Not sure if Kwela Tokens suit you?
          </h3>
          <p className="mt-4 max-w-[36rem]">
            Speak to a licensed investment adviser before you invest. InvestIQ Oak Wealth, a
            SECZim-licensed stockbroker and Zimbabwe Stock Exchange member firm, can explain the
            Offer, check whether it fits your plans and help you apply. InvestIQ is the Issuer
            Sponsor of this Offer and is paid by Quest for that role. You are free to ask any
            licensed adviser, broker, accountant or lawyer.
          </p>
        </div>
        <ul className="grid content-start gap-1 lg:col-span-6 sm:grid-cols-2">
          <li>
            <a
              className={`${item} ${linkClass}`}
              href={offer.links.calendly}
              target="_blank"
              rel="noreferrer"
              onClick={investiqClick("appointment")}
            >
              <CalendarClock className={icon} aria-hidden="true" />
              Book a 30-minute appointment
            </a>
          </li>
          <li>
            <a
              className={`${item} ${linkClass}`}
              href={offer.links.investiqWhatsapp}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                window.__lovableEvents?.track?.("project.whatsapp_clicked", {
                  target: "investiq_advice",
                });
              }}
            >
              <MessageCircle className={icon} aria-hidden="true" />
              WhatsApp InvestIQ
            </a>
          </li>
          <li>
            <a
              className={`${item} ${linkClass}`}
              href={offer.links.investiqSite}
              target="_blank"
              rel="noreferrer"
              onClick={investiqClick("website")}
            >
              <ExternalLink className={icon} aria-hidden="true" />
              Visit InvestIQ Oak Wealth
            </a>
          </li>
          <li className="sm:col-span-2">
            {offer.links.investiqOpenAccount ? (
              <a
                className={`${item} ${linkClass}`}
                href={offer.links.investiqOpenAccount}
                target="_blank"
                rel="noreferrer"
                onClick={investiqClick("open_account")}
              >
                <UserPlus className={icon} aria-hidden="true" />
                Open an investment account
              </a>
            ) : (
              <span className={item}>
                <UserPlus className={icon} aria-hidden="true" />
                <span>
                  Open an investment account: the "Open an Account" section of{" "}
                  <a
                    className={linkClass}
                    href={offer.links.investiqSite}
                    target="_blank"
                    rel="noreferrer"
                    onClick={investiqClick("open_account")}
                  >
                    that site
                  </a>{" "}
                  <Tbc>exact link</Tbc>
                </span>
              </span>
            )}
          </li>
          <li>
            <a
              className={`${item} ${linkClass}`}
              href={offer.links.investiqLearn}
              target="_blank"
              rel="noreferrer"
              onClick={investiqClick("learn")}
            >
              <GraduationCap className={icon} aria-hidden="true" />
              Learn the basics
            </a>
          </li>
          <li className="sm:col-span-2">
            <span className={item}>
              <Phone className={icon} aria-hidden="true" />
              <span>
                Call{" "}
                <a className={linkClass} href="tel:+263242720153">
                  +263 242 720153
                </a>{" "}
                /{" "}
                <a className={linkClass} href="tel:+263242720154">
                  720154
                </a>
                , Monday to Friday, 07:30 to 16:30
              </span>
            </span>
          </li>
        </ul>
      </div>
    </aside>
  );
}
