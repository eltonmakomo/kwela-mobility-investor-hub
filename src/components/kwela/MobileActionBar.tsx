import { TabLink } from "./TabLink";
import { whatsappUsHref, type Stage } from "@/config/offer";

/** Fixed at the bottom on phones. The page adds matching bottom padding so nothing is covered. */
export function MobileActionBar({ stage }: { stage: Stage }) {
  const cell =
    "flex min-h-14 flex-1 items-center justify-center px-1 text-center text-sm font-semibold whitespace-nowrap";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-background shadow-soft md:hidden"
    >
      {stage === "open" ? (
        <TabLink
          href="#how-to-apply"
          className={`${cell} bg-primary text-primary-foreground`}
          onClick={() =>
            window.__lovableEvents?.track?.("project.apply_clicked", { location: "action_bar" })
          }
        >
          How to apply
        </TabLink>
      ) : (
        <TabLink href="#help" className={`${cell} bg-primary text-primary-foreground`}>
          Help
        </TabLink>
      )}
      <a
        href={whatsappUsHref()}
        target="_blank"
        rel="noreferrer"
        className={`${cell} border-x border-border text-primary`}
        onClick={() =>
          window.__lovableEvents?.track?.("project.whatsapp_clicked", { target: "action_bar" })
        }
      >
        WhatsApp us
      </a>
      <TabLink href="#advice" className={`${cell} text-primary`}>
        Advice
      </TabLink>
    </nav>
  );
}
