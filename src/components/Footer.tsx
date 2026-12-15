import Link from "next/link";
import { profile } from "@/data/profile";
import { LocalTime } from "./LocalTime";
import { ArrowIcon } from "./ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="grid gap-10 text-sm sm:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Local time</p>
            <p className="mt-3 text-fg">
              <LocalTime timeZone={profile.timezone} /> · {profile.location}
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Elsewhere</p>
            <ul className="mt-3 space-y-2">
              {profile.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                    {s.label} <ArrowIcon className="size-3" />
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.email}`} className="link-underline">
                  Email
                </a>
              </li>
            </ul>
          </div>
          <div className="sm:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Navigate</p>
            <Link href="/#top" className="link-underline mt-3 inline-block">
              Back to top ↑
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden="true"
        className="pointer-events-none mt-12 select-none whitespace-nowrap text-center font-serif text-[22vw] leading-[0.8] tracking-tight text-fg/[0.07]"
      >
        {profile.name.split(" ").at(-1)}
      </p>
      <div className="mx-auto flex max-w-6xl justify-between px-4 pb-6 font-mono text-[11px] uppercase tracking-wider text-muted sm:px-6">
        <span>© <Year /> {profile.name}</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}

// Prerendered and cached at build time (required with cacheComponents).
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
