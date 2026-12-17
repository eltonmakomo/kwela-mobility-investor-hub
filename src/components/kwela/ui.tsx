import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-semibold leading-tight transition-colors text-center";
export const btnPrimary = cn(btnBase, "bg-primary text-primary-foreground hover:bg-kwela-navy");
export const btnOutline = cn(
  btnBase,
  "border-2 border-primary bg-background text-primary hover:bg-secondary",
);
export const btnOnDark = cn(btnBase, "bg-gold text-kwela-navy hover:bg-background");
export const btnGhostOnDark = cn(
  btnBase,
  "border-2 border-background/60 text-background hover:bg-background hover:text-kwela-navy",
);
export const linkClass =
  "font-medium text-kwela-blue underline underline-offset-4 hover:text-primary";

/** The Quest flame, used on every section label. */
export function Flame({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 14"
      className={cn("h-4 w-4 shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="flame-gradient"
          x1="11.2"
          y1="3.9"
          x2="3.2"
          y2="11.9"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#EF3E3D" />
          <stop offset="1" stopColor="#FFC828" />
        </linearGradient>
      </defs>
      <path
        fill="url(#flame-gradient)"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.25448 13.8359C8.95062 12.8064 9.01477 11.6945 8.44692 10.5002C8.28901 11.1409 8.00015 11.5298 7.58032 11.6669C7.97018 10.5535 7.64441 9.35058 6.60297 8.05818C6.58049 9.39299 6.25972 10.3653 5.64063 10.9752C4.78778 11.8146 4.79782 12.7619 5.67071 13.8171C2.04717 11.8888 1.53595 9.30248 4.137 6.05834C4.29833 6.84206 4.68926 7.32323 5.30985 7.50184C4.6334 4.63127 5.34513 2.18534 7.44502 0.164062C7.45792 4.64972 8.83345 5.04842 10.5726 7.05072C12.4503 9.45358 11.3469 12.2265 8.25448 13.8359Z"
      />
    </svg>
  );
}

/** Visible marker for anything the brief leaves open. */
export function Tbc({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-dashed border-kwela-navy/50 bg-gold/25 px-2 py-0.5 align-baseline text-sm font-medium text-kwela-navy",
        className,
      )}
    >
      To be confirmed{children ? <>: {children}</> : null}
    </span>
  );
}

export function ComingSoon({ label = "Coming soon" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 text-sm font-medium text-muted-foreground">
      {label}
    </span>
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        state === "hidden" && "reveal-hidden",
        state === "shown" && "reveal-shown",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  tint = false,
  dark = false,
  children,
  className,
}: {
  id?: string;
  tint?: boolean;
  dark?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-14 md:py-20",
        tint && "bg-tint",
        dark && "bg-kwela-navy text-background",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}

/** Section opening: flame-icon label, heading and one sentence. */
export function SectionIntro({
  label,
  heading,
  sentence,
  dark = false,
  className,
}: {
  label: string;
  heading: string;
  sentence?: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <header className={cn("mb-8 max-w-[46rem] md:mb-12", className)}>
      <p
        className={cn(
          "mb-4 inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1 text-sm font-medium",
          dark ? "bg-background/15 text-background" : "bg-secondary text-primary",
        )}
      >
        <Flame />
        {label}
      </p>
      <h2
        className={cn(
          "font-bold text-2xl leading-tight tracking-wide md:text-[2rem]",
          dark ? "text-background" : "text-primary",
        )}
      >
        {heading}
      </h2>
      {sentence ? (
        <p className={cn("mt-4 text-lg", dark ? "text-on-dark-muted" : "text-foreground")}>
          {sentence}
        </p>
      ) : null}
    </header>
  );
}
