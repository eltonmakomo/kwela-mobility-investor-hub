import { MessageCircle } from "lucide-react";
import { offer, whatsappUsHref } from "@/config/offer";
import { AdvicePanel } from "./AdvicePanel";
import { useRequestDialog } from "./RequestDialog";
import { btnOutline, btnPrimary, linkClass, Section, SectionIntro, Tbc } from "./ui";

const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

export function Help() {
  const openRequest = useRequestDialog();
  return (
    <Section id="help" tint>
      <SectionIntro
        label="Help"
        heading="Help and contacts"
        sentence="Questions? We reply within one working day."
      />

      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
        <div className="bg-background p-6">
          <h3 className="font-semibold text-primary">
            Help applying, documents, investor sessions
          </h3>
          <address className="mt-3 space-y-1.5 text-[0.95rem] not-italic">
            <p className="font-medium">InvestIQ Oak Wealth (Issuer Sponsor)</p>
            <p>
              <a className={linkClass} href={tel("+263242720153")}>
                +263 242 720153
              </a>{" "}
              /{" "}
              <a className={linkClass} href={tel("+263242720154")}>
                720154
              </a>
            </p>
            <p>
              WhatsApp{" "}
              <a
                className={linkClass}
                href={offer.links.investiqWhatsapp}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  window.__lovableEvents?.track?.("project.whatsapp_clicked", {
                    target: "investiq_help",
                  })
                }
              >
                +263 784 248 665
              </a>
            </p>
            <p>
              <a className={`${linkClass} break-all`} href="mailto:info@investiqoak.co.zw">
                info@investiqoak.co.zw
              </a>
            </p>
            <p>123 Borrowdale Road, Gunhill, Harare</p>
            <p className="text-muted-foreground">Monday to Friday, 07:30 to 16:30</p>
          </address>
        </div>
        <div className="bg-background p-6">
          <h3 className="font-semibold text-primary">The Kwela programme and Quest</h3>
          <address className="mt-3 space-y-1.5 text-[0.95rem] not-italic">
            <p>
              <a className={linkClass} href={tel("+263242783451")}>
                +263 242 783451-2
              </a>
            </p>
            <p>
              <a className={`${linkClass} break-all`} href="mailto:info@quest-fin.com">
                info@quest-fin.com
              </a>
            </p>
            <p>6 Rochester Crescent, Alexandra Park, Harare</p>
            <p>
              WhatsApp{" "}
              {offer.kwelaWhatsappNumber ? (
                `+${offer.kwelaWhatsappNumber}`
              ) : (
                <Tbc>Kwela WhatsApp number</Tbc>
              )}
            </p>
          </address>
        </div>
        <div className="bg-background p-6">
          <h3 className="font-semibold text-primary">Holding, allotment and payments</h3>
          <address className="mt-3 space-y-1.5 text-[0.95rem] not-italic">
            <p className="font-medium">Corpserve Registrars (Registrar and Transfer Secretary)</p>
            <p>
              <a className={linkClass} href={tel("+263242751559")}>
                +263 242 751559-61
              </a>
            </p>
            <p>
              <a className={`${linkClass} break-all`} href="mailto:corpserve@escrowgroup.org">
                corpserve@escrowgroup.org
              </a>
            </p>
            <p>2nd Floor, ZB Centre, corner First Street and Kwame Nkrumah Avenue, Harare</p>
          </address>
        </div>
        <div className="bg-background p-6">
          <h3 className="font-semibold text-primary">Your investor account</h3>
          <p className="mt-3 text-[0.95rem]">
            <a className={linkClass} href={offer.links.ctrade} target="_blank" rel="noreferrer">
              C-TRADE
            </a>{" "}
            or your FINSEC broker
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={whatsappUsHref()}
          target="_blank"
          rel="noreferrer"
          className={btnPrimary}
          onClick={() =>
            window.__lovableEvents?.track?.("project.whatsapp_clicked", { target: "help" })
          }
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          WhatsApp us
        </a>
        <button type="button" className={btnOutline} onClick={() => openRequest("session")}>
          Book a place at an investor session
        </button>
        <button type="button" className={btnOutline} onClick={() => openRequest("callback")}>
          Ask us to call you back
        </button>
      </div>
      {offer.kwelaWhatsappNumber ? null : (
        <p className="mt-3 text-sm text-muted-foreground">
          Until the Kwela WhatsApp number is confirmed, "WhatsApp us" opens InvestIQ Oak Wealth's
          WhatsApp help line.
        </p>
      )}

      <p className="mt-8 max-w-[46rem]">
        Free sessions in Harare, Bulawayo, online and for Zimbabweans abroad, so you understand what
        you are buying before you invest.{" "}
        {offer.sessionDetails ?? <Tbc>Dates, times and registration link</Tbc>}
      </p>

      <div className="mt-10">
        <AdvicePanel />
      </div>
    </Section>
  );
}
