import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">{eyebrow}</p>
      )}
      <h2
        className={cn(
          "mt-3 text-3xl leading-tight font-semibold sm:text-4xl",
          light ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      <div
        className={cn("gold-rule mt-5 h-px w-40", align === "center" && "mx-auto")}
        aria-hidden="true"
      />
      {subtitle && (
        <p className={cn("mt-5 leading-relaxed", light ? "text-white/70" : "text-muted-foreground")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-royal-deep pt-32 pb-16 sm:pt-40 sm:pb-24">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-royal-deep/55 via-royal-deep/40 to-royal-deep/90"
        aria-hidden="true"
      />
      <div
        className="animate-float-3d orb-3d absolute -top-16 right-10 hidden h-40 w-40 rounded-full bg-[radial-gradient(closest-side,oklch(0.72_0.13_82/0.4),transparent)] blur-xl sm:block"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="animate-rise max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">{eyebrow}</p>
          <h1 className="mt-4 text-4xl leading-tight font-semibold text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle && <p className="mt-5 text-lg leading-relaxed text-white/75">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "card-3d rounded-2xl border border-border bg-card p-6 shadow-[0_18px_40px_-32px_oklch(0.36_0.14_21)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Pill({
  active,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-gold bg-gold text-royal-deep"
          : "border-border bg-card text-muted-foreground hover:border-gold hover:text-foreground",
      )}
      {...props}
    >
      {children}
    </button>
  );
}
