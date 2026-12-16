import Link from "next/link";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

// Simple brand marks (GitHub and LinkedIn logos), 24x24.
const icons: Record<string, string> = {
  GitHub:
    "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z",
  LinkedIn:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
};

/** Floating pill navigation, as in the original design. */
export function Header() {
  const [first, ...rest] = profile.name.toLowerCase().split(" ");
  const social = profile.socials.filter((s) => s.label in icons);
  return (
    <header className="sticky top-4 z-30 mt-4">
      <div className="flex items-center justify-between gap-4 rounded-full border border-rule bg-bg/75 py-2 pl-5 pr-2 backdrop-blur-md">
        <Link href="/" className="font-mono text-sm tracking-tight">
          {first}
          <span className="text-accent">.</span>
          {rest.join("")}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm text-muted">
          <span className="hidden items-center gap-1 sm:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-full px-3 py-1.5 transition-colors hover:bg-surface-2 hover:text-fg">
                {n.label}
              </Link>
            ))}
          </span>
          {social.map((s) => (
            <a
              key={s.href}
              href={s.href}
              aria-label={s.label}
              title={s.label}
              className="grid size-9 place-items-center rounded-full transition-colors hover:bg-surface-2 hover:text-fg"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
                <path d={icons[s.label]} />
              </svg>
            </a>
          ))}
          <ThemeToggle />
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              className="ml-1 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              CV
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
