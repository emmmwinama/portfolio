import type { CSSProperties, ReactNode } from "react";

/** Stagger helper for scroll-reveal: <div data-reveal style={delay(2)}> */
export const delay = (i: number, step = 90) => ({ "--d": `${i * step}ms` }) as CSSProperties;

export function SectionHeading({
  index,
  label,
  title,
  lead,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lead?: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8" data-reveal>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent-ink">{index}</span>
          <span className="h-px w-8 bg-border" />
          {label}
        </p>
        <h2 className="mt-5 text-balance text-4xl font-medium tracking-tight sm:text-6xl">{title}</h2>
      </div>
      {lead && (
        <p className="text-balance text-muted md:col-span-4 md:pb-2" data-reveal style={delay(1)}>
          {lead}
        </p>
      )}
    </div>
  );
}

export function Serif({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic tracking-normal">{children}</em>;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
      {children}
    </li>
  );
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/** A minimal app window frame around a screenshot. */
export function WindowFrame({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)]">
      <div className="flex h-9 items-center gap-1.5 border-b border-border bg-surface-2 px-4">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        {label && <span className="ml-3 truncate font-mono text-[11px] text-muted">{label}</span>}
      </div>
      {children}
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((s) => (
        <li key={s} className="flex items-center whitespace-nowrap px-6 text-2xl font-medium text-muted sm:text-3xl">
          {s}
          <span className="ml-12 text-accent">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="group relative flex overflow-hidden border-y border-border py-6 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
