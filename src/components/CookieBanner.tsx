import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

const PRIVACY_URL =
  "https://quest-fin.com/wp-content/uploads/2025/10/Quest-Financial-Services-Privacy-Policy.pdf";
const button =
  "inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border-2 border-primary bg-background px-5 font-semibold text-primary hover:bg-secondary";

export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className ?? "text-sm underline underline-offset-4"}
      onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
    >
      Cookie settings
    </button>
  );
}

export function CookieBanner() {
  const [view, setView] = useState<"closed" | "ask" | "settings">("closed");
  const [mustAnswer, setMustAnswer] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    let live = true;
    const check = () =>
      void needsAnswer(["analytics"]).then((needed) => {
        if (!live) return;
        setMustAnswer(needed);
        if (needed) setView((v) => (v === "closed" ? "ask" : v));
      });
    // Ask only once the page has finished loading, so the dialog never opens mid-render.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      timer = setTimeout(check, 400);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const openSettings = () => {
      setGpc(
        (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
      );
      setAnalytics(readChoice("analytics") === "granted");
      setView("settings");
    };
    window.addEventListener("open-cookie-settings", openSettings);
    const off = onConsentChange(check);
    return () => {
      live = false;
      if (timer) clearTimeout(timer);
      window.removeEventListener("load", start);
      window.removeEventListener("open-cookie-settings", openSettings);
      off();
    };
  }, []);

  const answer = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice });
    setMustAnswer(false);
    setView("closed");
  };

  return (
    <DialogPrimitive.Root
      open={view !== "closed"}
      onOpenChange={(open) => {
        if (!open && !mustAnswer) setView("closed");
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-kwela-navy/60" />
        <DialogPrimitive.Content
          aria-describedby="cookie-text"
          onEscapeKeyDown={(e) => mustAnswer && e.preventDefault()}
          onInteractOutside={(e) => mustAnswer && e.preventDefault()}
          className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl bg-background p-6 shadow-soft md:p-8"
        >
          <DialogPrimitive.Title className="text-xl font-semibold text-primary">
            {view === "settings" ? "Cookie settings" : "Your privacy"}
          </DialogPrimitive.Title>

          {view === "settings" ? (
            <div id="cookie-text" className="mt-4 space-y-4">
              <div className="rounded-xl bg-tint p-4">
                <p className="font-semibold">Necessary</p>
                <p className="text-[0.95rem]">
                  Always on. We count visits without identifying you.
                </p>
              </div>
              <label className="flex items-start justify-between gap-4 rounded-xl border border-border p-4">
                <span>
                  <span className="block font-semibold">Analytics, provided by Lovable</span>
                  <span className="text-[0.95rem]">
                    Measures clicks and other actions on this page.
                  </span>
                </span>
                <input
                  type="checkbox"
                  role="switch"
                  className="mt-1 h-6 w-6 shrink-0 accent-primary"
                  checked={analytics && !gpc}
                  disabled={gpc}
                  onChange={(e) => setAnalytics(e.target.checked)}
                />
              </label>
              {gpc ? (
                <p className="text-[0.95rem] text-muted-foreground">
                  Your browser's privacy signal applies, so analytics stays off.
                </p>
              ) : null}
              <button
                type="button"
                className={`${button} w-full bg-primary text-primary-foreground hover:bg-kwela-navy`}
                onClick={() => answer(analytics && !gpc ? "granted" : "denied")}
              >
                Save settings
              </button>
            </div>
          ) : (
            <>
              <p id="cookie-text" className="mt-3">
                We count visits without identifying you. If you accept, we also measure clicks and
                other actions. This helps us improve the site. Read Quest's{" "}
                <a
                  href={PRIVACY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-kwela-blue underline underline-offset-4"
                >
                  Privacy Policy
                </a>
                .
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" className={button} onClick={() => answer("denied")}>
                  Reject all
                </button>
                <button type="button" className={button} onClick={() => answer("granted")}>
                  Accept all
                </button>
              </div>
              <button
                type="button"
                className="mt-4 min-h-11 text-[0.95rem] text-muted-foreground underline underline-offset-4"
                onClick={() => {
                  setAnalytics(readChoice("analytics") === "granted");
                  setView("settings");
                }}
              >
                Cookie settings
              </button>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
