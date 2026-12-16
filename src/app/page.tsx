import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { credentials, education, experience, profile, projects, site, skills } from "@/data/profile";

/** A page section with a large heading above its content. */
function Section({ id, label, children }: { id?: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id && `${id}-h`} className="fade-in border-t border-rule py-16 sm:py-20">
      <h2 id={id && `${id}-h`} className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {label}
      </h2>
      <div className="mt-8 min-w-0">{children}</div>
    </section>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return <li className="rounded-full border border-rule bg-surface px-2.5 py-0.5 text-[13px] text-muted">{children}</li>;
}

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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Intro */}
      <div className="grid gap-12 pb-20 pt-16 sm:pt-24 md:grid-cols-[1fr_16rem] md:items-end">
        <div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] text-muted">
            <span>{profile.location}</span>
            {profile.availability && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-accent">{profile.availability}</span>
              </>
            )}
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-snug sm:text-xl">{profile.headline}</p>
          <div className="mt-6 max-w-[36rem] space-y-4 text-muted">
            {profile.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-[15px]">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-accent px-4 py-2 font-medium text-bg transition-opacity hover:opacity-90"
            >
              Email me
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="rounded-md border border-rule bg-surface px-4 py-2 transition-colors hover:border-fg/40">
                Download CV
              </a>
            )}
            {profile.socials
              .filter((s) => s.label !== "ByteBridge")
              .map((s) => (
                <a key={s.href} href={s.href} className="prose-link px-1">
                  {s.label}
                </a>
              ))}
          </div>
        </div>
        <figure className="max-w-[16rem]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-rule bg-mark">
            <Image
              src={profile.avatar}
              alt={`${profile.name}, standing outside in a dark suit`}
              fill
              priority
              sizes="240px"
              className="object-cover object-[50%_15%]"
            />
          </div>
          <figcaption className="mt-2 text-xs text-muted">Photo: Alpha Creations</figcaption>
        </figure>
      </div>

      <Section id="about" label="About">
        <div className="max-w-[38rem] space-y-4">
          {profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="work" label="Selected work">
        <ul className="grid gap-4 sm:grid-cols-2">
          {featured.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group flex h-full flex-col rounded-lg border border-rule bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <p className="flex items-center justify-between gap-3 font-mono text-xs text-muted">
                  <span>{p.category}</span>
                  {p.status && <span className="text-accent">{p.status}</span>}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  {p.title}
                  <span aria-hidden="true" className="ml-1.5 inline-block text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                    →
                  </span>
                </h3>
                {p.client && <p className="mt-0.5 text-sm text-muted">{p.client}</p>}
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.tagline}</p>
                <p className="mt-5 border-t border-rule pt-4 font-mono text-xs text-muted">{p.stack.join(" · ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Other projects">
        <ul className="divide-y divide-rule border-y border-rule">
          {others.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group grid gap-x-4 py-3 transition-colors hover:bg-surface sm:grid-cols-[13rem_1fr] sm:px-2"
              >
                <span className="font-medium group-hover:text-accent">{p.title}</span>
                <span className="text-[15px] text-muted">{p.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] text-muted">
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

      <Section id="experience" label="Experience">
        <ol className="relative space-y-10 border-l border-rule pl-6">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.start}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[29.5px] top-2 size-2.5 rounded-full border-2 border-bg ${i === 0 ? "bg-accent" : "bg-rule"}`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-medium">{job.role}</h3>
                <p className="font-mono text-xs text-muted">
                  {job.start} to {job.end}
                </p>
              </div>
              <p className="text-[15px] text-muted">
                {job.href ? (
                  <a href={job.href} className="prose-link">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
                {job.location && `, ${job.location}`}
              </p>
              <ul className="mt-3 max-w-[40rem] list-disc space-y-1 pl-5 marker:text-accent">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Education">
        {education.map((e) => (
          <div key={e.school}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-medium">{e.degree}</h3>
              <p className="font-mono text-xs text-muted">{e.years}</p>
            </div>
            <p className="text-[15px] text-muted">{e.school}</p>
            {e.note && <p className="mt-2 max-w-[38rem]">{e.note}</p>}
          </div>
        ))}
      </Section>

      <Section label="Awards and certificates">
        {award && (
          <div className="mb-6 rounded-lg border border-accent/30 bg-accent-soft p-5">
            <p className="font-mono text-xs text-accent">{award.year}</p>
            <h3 className="mt-1 font-medium">{award.title}</h3>
            <p className="mt-1 text-[15px] text-muted">{award.note}</p>
            {award.href && (
              <a href={award.href} className="prose-link mt-2 inline-block text-[15px]">
                See the certificate on {award.issuer}
              </a>
            )}
          </div>
        )}
        <ul className="space-y-2.5">
          {certs.map((c) => (
            <li key={c.title} className="grid grid-cols-[3.5rem_1fr] gap-x-3">
              <span className="pt-0.5 font-mono text-xs text-muted">{c.year}</span>
              <span>
                {c.title}
                <span className="text-muted">, {c.issuer}</span>
                {c.href && (
                  <>
                    {" "}
                    <a href={c.href} className="prose-link text-sm">
                      verify
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Skills">
        <dl className="space-y-4">
          {skills.map((g) => (
            <div key={g.group} className="grid gap-x-4 gap-y-1.5 sm:grid-cols-[9rem_1fr]">
              <dt className="pt-0.5 text-[15px] text-muted">{g.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="contact" label="Contact">
        <div className="rounded-lg border border-rule bg-surface p-6 sm:p-8">
          <p className="max-w-[34rem] text-lg">
            For enquiries about employment or any of the projects above, please contact me by email.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-accent px-4 py-2 text-[15px] font-medium text-bg transition-opacity hover:opacity-90"
            >
              {profile.email}
            </a>
            {linkedin && (
              <a href={linkedin.href} className="prose-link text-[15px]">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
