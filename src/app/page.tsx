import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { credentials, education, experience, profile, projects, site, skills } from "@/data/profile";

/** Section with a small mono label above a large serif title. */
function Section({ id, label, title, children }: { id?: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id && `${id}-h`} className="fade-in py-20 sm:py-28">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{label}</p>
      <h2 id={id && `${id}-h`} className="mt-3 text-balance font-serif text-4xl leading-[1.05] sm:text-6xl">
        {title}
      </h2>
      <div className="mt-12 min-w-0">{children}</div>
    </section>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

const card = "spotlight rounded-3xl border border-rule bg-surface";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: site.url,
    image: `${site.url}${profile.avatar}`,
    email: `mailto:${profile.email}`,
    sameAs: profile.socials.map((s) => s.href),
    worksFor: { "@type": "GovernmentOrganization", name: experience[0].company },
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    award: credentials.filter((c) => c.kind === "Award").map((c) => `${c.title} (${c.year})`),
    knowsAbout: skills.flatMap((s) => s.items),
  };

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");
  const award = credentials.find((c) => c.kind === "Award");
  const certs = credentials.filter((c) => c.kind !== "Award");

  // Figures taken from the experience and project records.
  const stats = [
    { value: "50+", label: "MDAs using PPDA e-Services" },
    { value: "220+", label: "Institutions trained on MANePS" },
    { value: String(projects.length), label: "Products built" },
    { value: "1st", label: "Zindi IndabaX 2021" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Intro */}
      <section className="relative isolate pt-20 sm:pt-28">
        <div aria-hidden="true" className="absolute -inset-x-8 -top-32 bottom-0 -z-10 bg-grid opacity-60" />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-[-10%] -z-10 size-[460px] rounded-full bg-accent/15 blur-[90px]"
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            {profile.availability && (
              <p className="inline-flex items-center gap-2.5 rounded-full border border-rule bg-surface/60 py-1.5 pl-2.5 pr-4 text-xs backdrop-blur">
                <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
                {profile.availability}
              </p>
            )}
            <p className="mt-8 font-mono text-sm uppercase tracking-[0.2em] text-muted">
              {profile.role} · {profile.location}
            </p>
            <h1 className="mt-4 text-6xl font-medium leading-[0.98] tracking-tight sm:text-8xl">
              {profile.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-balance text-lg text-muted sm:text-xl">{profile.headline}</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                View selected work
                <Arrow className="size-4 transition-transform group-hover:rotate-45" />
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface/60 px-6 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:border-fg"
                >
                  Download CV
                </a>
              )}
              <a href={`mailto:${profile.email}`} className="link-underline ml-2 text-sm font-medium">
                {profile.email}
              </a>
            </div>
          </div>

          <figure className="relative mx-auto w-64 sm:w-72 lg:col-span-4 lg:w-full">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-rule bg-surface-2">
              <Image
                src={profile.avatar}
                alt={`${profile.name}, standing outside in a dark suit`}
                fill
                priority
                sizes="(min-width: 1024px) 360px, 288px"
                className="object-cover object-[50%_18%]"
              />
              <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 text-xs text-white backdrop-blur-md">
                <span>{profile.location}</span>
                <span className="text-white/70">Photo: Alpha Creations</span>
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Figures */}
        <dl className="mt-24 grid grid-cols-2 border-t border-rule sm:grid-cols-4">
          {stats.map((st) => (
            <div
              key={st.label}
              className="border-b border-rule py-6 pr-4 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
            >
              <dt className="sr-only">{st.label}</dt>
              <dd className="font-serif text-5xl italic sm:text-6xl">{st.value}</dd>
              <dd className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{st.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section id="about" label="About" title="Profile">
        <div className="grid gap-4 md:grid-cols-6">
          <div className={`${card} p-8 sm:p-10 md:col-span-4`}>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {[...profile.intro, ...profile.summary].map((p, i) => (
                <p key={p} className={i === 0 ? "text-fg" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="grid content-start gap-4 md:col-span-2">
            {education.map((e) => (
              <div key={e.school} className={`${card} p-8`}>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Education</p>
                <p className="mt-4 font-serif text-3xl leading-tight">{e.degree}</p>
                <p className="mt-2 text-sm text-muted">
                  {e.school}
                  {e.years && ` · ${e.years}`}
                </p>
                {e.note && <p className="mt-4 border-t border-rule pt-4 text-sm text-muted">{e.note}</p>}
              </div>
            ))}
            <div className="rounded-3xl bg-accent p-8 text-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">Currently</p>
              <p className="mt-4 text-xl font-medium leading-snug">
                {experience[0].role}, {experience[0].company}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="work" label="Work" title="Selected work">
        <ul className="grid gap-4 md:grid-cols-2">
          {featured.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className={`${card} group flex h-full flex-col p-7 transition-colors hover:border-accent/40`}>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted">{p.category}</p>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-rule transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <Arrow className="size-4 transition-transform group-hover:rotate-45" />
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-3xl leading-tight sm:text-4xl">
                  {p.title}
                  {p.status && <span className="ml-3 align-middle font-sans text-xs text-accent-ink">{p.status}</span>}
                </h3>
                {p.client && <p className="mt-1 text-sm text-muted">{p.client}</p>}
                <p className="mt-4 flex-1 leading-relaxed text-muted">{p.tagline}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <li key={t} className="rounded-full border border-rule px-2.5 py-0.5 font-mono text-[11px] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-20 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Other projects</h3>
        <ul className="mt-4 border-t border-rule">
          {others.map((p) => (
            <li key={p.slug} className="border-b border-rule">
              <Link
                href={`/projects/${p.slug}`}
                className="group grid items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[16rem_1fr_auto]"
              >
                <span className="font-serif text-2xl transition-colors group-hover:text-accent">{p.title}</span>
                <span className="text-[15px] text-muted">{p.tagline}</span>
                <Arrow className="hidden size-4 text-muted transition-transform group-hover:rotate-45 group-hover:text-accent sm:block" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[15px] text-muted">
          Source code for selected projects is available on{" "}
          <a href="https://github.com/emmmwinama" className="prose-link">
            GitHub
          </a>
          . ByteBridge projects are also listed on{" "}
          <a href="https://www.bytebridgemw.tech/portfolio" className="prose-link">
            the ByteBridge website
          </a>
          .
        </p>
      </Section>

      <Section id="experience" label="Experience" title="Professional experience">
        <ol className="border-t border-rule">
          {experience.map((job) => (
            <li key={`${job.company}-${job.start}`} className="grid gap-x-10 gap-y-3 border-b border-rule py-10 md:grid-cols-12">
              <p className="font-mono text-xs uppercase tracking-wider text-muted md:col-span-3">
                {job.start} - {job.end}
              </p>
              <div className="md:col-span-9">
                <h3 className="text-2xl font-medium tracking-tight">{job.role}</h3>
                <p className="mt-1 text-muted">
                  {job.href ? (
                    <a href={job.href} className="link-underline">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                  {job.location && `, ${job.location}`}
                </p>
                <ul className="mt-5 max-w-3xl space-y-2 text-muted">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Credentials" title="Certifications and awards">
        <div className="grid gap-4 md:grid-cols-5">
          {award && (
            <div className="rounded-3xl bg-accent p-8 text-white md:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">Award · {award.year}</p>
              <p className="mt-6 font-serif text-6xl italic">1st</p>
              <h3 className="mt-4 text-xl font-medium leading-snug">{award.title}</h3>
              {award.note && <p className="mt-3 text-white/80">{award.note}</p>}
              {award.href && (
                <a href={award.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4">
                  View certificate <Arrow className="size-3.5" />
                </a>
              )}
            </div>
          )}
          <ul className={`${card} divide-y divide-rule px-7 md:col-span-3`}>
            {certs.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-4 py-4">
                <span>
                  {c.title}
                  <span className="block text-sm text-muted">
                    {c.issuer}
                    {c.href && (
                      <>
                        {" · "}
                        <a href={c.href} className="prose-link">
                          verify
                        </a>
                      </>
                    )}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-xs text-muted">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section label="Skills" title="Technical skills">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group} className={`${card} p-6`}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full bg-surface-2 px-2.5 py-1 text-[13px]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <section id="contact" aria-labelledby="contact-h" className="fade-in py-20 sm:py-28">
        <div className={`${card} overflow-hidden p-10 sm:p-16`}>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Contact</p>
          <h2 id="contact-h" className="mt-3 max-w-3xl text-balance font-serif text-4xl leading-[1.05] sm:text-6xl">
            For enquiries about employment or any of the projects above, please contact me by email.
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {profile.email}
              <Arrow className="size-4 transition-transform group-hover:rotate-45" />
            </a>
            {linkedin && (
              <a href={linkedin.href} className="link-underline text-sm font-medium">
                LinkedIn
              </a>
            )}
            {profile.socials
              .filter((s) => s.label === "GitHub" || s.label === "Zindi")
              .map((s) => (
                <a key={s.href} href={s.href} className="link-underline text-sm font-medium">
                  {s.label}
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
