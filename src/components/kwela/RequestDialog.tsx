import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { offer } from "@/config/offer";
import { btnPrimary, linkClass } from "./ui";

export type RequestKind = "callback" | "session" | "briefing" | "viewing" | "alerts";

const titles: Record<RequestKind, { title: string; intro: string }> = {
  callback: {
    title: "Ask us to call you back",
    intro: "Leave your details and the help desk will call you.",
  },
  session: {
    title: "Book a place at an investor session",
    intro: "Free sessions in Harare, Bulawayo, online and for Zimbabweans abroad.",
  },
  briefing: {
    title: "Book a briefing with the Kwela team",
    intro: "For companies, funds and institutions.",
  },
  viewing: {
    title: "Book a time to view",
    intro: "View the documents at Quest or InvestIQ, Monday to Friday during business hours.",
  },
  alerts: {
    title: "Get tokenholder alerts",
    intro: "Hear of each payment and notice by email or WhatsApp.",
  },
};

const Ctx = createContext<(kind: RequestKind) => void>(() => {});
export const useRequestDialog = () => useContext(Ctx);

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "town", label: "Town", type: "text", autoComplete: "address-level2" },
  { name: "country", label: "Country", type: "text", autoComplete: "country-name" },
] as const;

type Status =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "not-connected" }
  | { kind: "sent" };

export function RequestDialogProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<RequestKind | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const open = useCallback((k: RequestKind) => {
    setStatus({ kind: "idle" });
    setKind(k);
  }, []);
  const copy = kind ? titles[kind] : null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    // Spam protection: a hidden field people never fill in.
    if (String(data.get("website") ?? "") !== "") return;
    for (const f of fields) {
      const value = String(data.get(f.name) ?? "").trim();
      if (value.length === 0 || value.length > 120) {
        setStatus({ kind: "error", message: `Please enter your ${f.label.toLowerCase()}.` });
        return;
      }
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(data.get("email")))) {
      setStatus({ kind: "error", message: "Please enter a valid email address." });
      return;
    }
    if (data.get("consent") !== "on") {
      setStatus({ kind: "error", message: "Please tick the consent box so we may contact you." });
      return;
    }
    if (!offer.formEndpoint) {
      // Destinations not supplied yet: never show a false success message.
      setStatus({ kind: "not-connected" });
      return;
    }
    try {
      const payload = Object.fromEntries(
        fields.map((f) => [f.name, String(data.get(f.name) ?? "").trim()]),
      );
      const res = await fetch(offer.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ request: kind, ...payload }),
      });
      if (!res.ok) throw new Error("Request failed");
      if (kind === "callback") window.__lovableEvents?.track?.("project.callback_requested", {});
      setStatus({ kind: "sent" });
    } catch {
      setStatus({
        kind: "error",
        message: "We could not send your request. Please call +263 242 720153 instead.",
      });
    }
  }

  const value = useMemo(() => open, [open]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <Dialog open={kind !== null} onOpenChange={(o) => !o && setKind(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl text-primary">{copy?.title}</DialogTitle>
            <DialogDescription className="text-base text-foreground">
              {copy?.intro}
            </DialogDescription>
          </DialogHeader>

          {status.kind === "sent" ? (
            <p role="status" className="rounded-lg bg-tint p-4">
              Thank you. Your request has been sent, and we reply within one working day.
            </p>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-4">
              {fields.map((f) => (
                <div key={f.name} className="grid gap-1.5">
                  <Label htmlFor={`req-${f.name}`} className="text-base">
                    {f.label}
                  </Label>
                  <Input
                    id={`req-${f.name}`}
                    name={f.name}
                    type={f.type}
                    autoComplete={f.autoComplete}
                    maxLength={120}
                    required
                    className="h-12 text-base"
                  />
                </div>
              ))}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="req-website">Website</label>
                <input
                  id="req-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <label className="flex items-start gap-3 text-base">
                <input
                  type="checkbox"
                  name="consent"
                  className="mt-1 h-5 w-5 shrink-0 accent-primary"
                />
                <span>
                  I agree that Quest and InvestIQ Oak Wealth may use these details to contact me
                  about Kwela Mobility Tokens, under the Cyber and Data Protection Act [Chapter
                  12:07].
                </span>
              </label>
              <p className="text-sm text-muted-foreground">
                We never ask for ID numbers or bank details on this form.
              </p>

              {status.kind === "error" ? (
                <p
                  role="alert"
                  className="rounded-lg border border-border bg-tint p-3 font-medium text-kwela-navy"
                >
                  {status.message}
                </p>
              ) : null}
              {status.kind === "not-connected" ? (
                <p
                  role="alert"
                  className="rounded-lg border border-kwela-navy/30 bg-gold/20 p-4 text-kwela-navy"
                >
                  <strong>Your request has not been sent.</strong> This form is not connected yet.
                  Please call InvestIQ on{" "}
                  <a className={linkClass} href="tel:+263242720153">
                    +263 242 720153
                  </a>{" "}
                  or{" "}
                  <a
                    className={linkClass}
                    href={offer.links.investiqWhatsapp}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp InvestIQ
                  </a>{" "}
                  instead.
                </p>
              ) : null}

              <button type="submit" className={btnPrimary}>
                Send request
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}
