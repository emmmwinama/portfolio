import Link from "next/link";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 -mx-5 border-b border-rule bg-bg/85 px-5 backdrop-blur-md sm:-mx-8 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
        <Link href="/" className="flex items-center gap-2.5 font-medium">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-accent font-mono text-[10px] tracking-tight text-bg"
          >
            EM
          </span>
          {profile.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-[15px] text-muted">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-md px-2.5 py-1 transition-colors hover:bg-mark hover:text-fg">
              {n.label}
            </Link>
          ))}
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="rounded-md px-2.5 py-1 transition-colors hover:bg-mark hover:text-fg">
              CV
            </a>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
