import Image from "next/image";
import Link from "next/link";
import {
  credentials,
  education,
  experience,
  process,
  profile,
  projects,
  services,
  site,
  skills,
  stats,
} from "@/data/profile";
import { ArrowIcon, Marquee, SectionHeading, Serif, Tag, delay } from "@/components/ui";
import { CopyEmail } from "@/components/CopyEmail";
import { LocalTime } from "@/components/LocalTime";
import { ProjectCover } from "@/components/ProjectCover";

// Bento spans for featured cards (6-column grid).
const coverAspect = ["aspect-[16/10] md:aspect-auto", "aspect-[16/10]", "aspect-[16/10]", "aspect-[16/10]", "aspect-[16/10]", "aspect-[16/10] md:aspect-[24/9]"];
const bento = ["md:col-span-4 md:row-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-3", "md:col-span-3", "md:col-span-6"];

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
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    knowsAbout: skills.flatMap((s) => s.items),
    worksFor: { "@type": "GovernmentOrganization", name: experience[0].company },
    award: credentials.filter((c) => c.kind === "Award").map((c) => `${c.title} (${c.year})`),
  };
  const github = profile.socials.find((s) => s.label === "GitHub")?.href;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const headlineStats = [...stats, { value: String(projects.length), label: "Products built" }];
  const award = credentials.find((c) => c.kind === "Award");
  const certs = credentials.filter((c) => c.kind !== "Award");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* ───────────── Hero ───────────── */}
      <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-40">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60" />
        <div aria-hidden="true" className="blob absolute -top-24 right-[-10%] -z-10 size-[520px] rounded-full bg-accent/25" />
        <div aria-hidden="true" className="blob absolute bottom-0 left-[-15%] -z-10 size-[420px] rounded-full bg-fg/10 [animation-delay:-6s]" />

        <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            {profile.availability && (
              <p data-reveal className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 py-1.5 pl-2 pr-4 text-xs backdrop-blur">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </p>
            )}
            <h1 className="mt-8">
              <span data-reveal style={delay(1)} className="block font-mono text-sm uppercase tracking-[0.2em] text-muted">
                {profile.name} — {profile.role}
              </span>
              <span
                data-reveal
                style={delay(2)}
                className="mt-5 block text-balance text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.5rem]"
              >
                I build software that feels <Serif>effortless</Serif>
                <span className="text-accent">.</span>
              </span>
            </h1>
            <p data-reveal style={delay(3)} className="mt-8 max-w-xl text-balance text-lg text-muted sm:text-xl">
              {profile.headline}
            </p>
            <div data-reveal style={delay(4)} className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white shadow-[0_10px_40px_-10px_var(--accent)] transition-transform hover:scale-[1.03]"
              >
                See selected work
                <ArrowIcon className="size-4 transition-transform group-hover:rotate-45" />
              </a>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-6 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:border-fg"
                >
                  Download résumé
                </a>
              )}
              <a href="#contact" className="link-underline ml-2 text-sm font-medium">
                {profile.email}
              </a>
            </div>
          </div>

          {/* Portrait with rotating badge */}
          <div data-reveal style={delay(3)} className="relative mx-auto w-64 sm:w-72 lg:col-span-4 lg:w-full">
            <div className="animate-float relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-surface-2 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.6)]">
              <Image
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 360px, 288px"
                className="object-cover object-[50%_20%] grayscale-[15%]"
              />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 text-xs text-white backdrop-blur-md">
                <span>{profile.location}</span>
                <span className="font-mono">
                  <LocalTime timeZone={profile.timezone} /> local
                </span>
              </div>
            </div>
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="animate-spin-slow absolute -left-10 -top-10 size-32 text-fg sm:size-36"
            >
              <defs>
                <path id="ring" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
              </defs>
              <circle cx="100" cy="100" r="95" className="fill-bg" />
              <text className="fill-current font-mono text-[13px] uppercase">
                <textPath href="#ring" textLength="448" lengthAdjust="spacing">Available for work • Senior programmer •</textPath>
              </text>
              <circle cx="100" cy="100" r="10" className="fill-accent" />
            </svg>
          </div>
        </div>

        {/* Platforms strip */}
        <div className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
          <dl className="grid grid-cols-2 border-t border-border sm:grid-cols-4">
            {headlineStats.map((st, i) => (
              <div
                key={st.label}
                data-reveal
                style={delay(i)}
                className="border-b border-border py-6 pr-4 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
              >
                <dt className="sr-only">{st.label}</dt>
                <dd className="font-serif text-5xl italic sm:text-6xl">{st.value}</dd>
                <dd className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{st.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Marquee items={skills.flatMap((s) => s.items).slice(0, 16)} />
      </section>

      {/* ───────────── About ───────────── */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              Systems thinking, <Serif>human</Serif> interfaces.
            </>
          }
        />
        <div className="mt-16 grid gap-4 md:grid-cols-6">
          <div data-reveal className="spotlight rounded-3xl border border-border bg-surface p-8 md:col-span-4 sm:p-10">
            <div className="space-y-5 text-lg leading-relaxed text-muted sm:text-xl">
              {profile.summary.map((p, i) => (
                <p key={p} className={i === 0 ? "text-fg" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:col-span-2">
            {education.map((e) => (
              <div key={e.school} data-reveal style={delay(1)} className="spotlight rounded-3xl border border-border bg-surface p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Education</p>
                <p className="mt-4 font-serif text-3xl leading-tight">{e.degree}</p>
                <p className="mt-2 text-sm text-muted">
                  {e.school}
                  {e.years && ` · ${e.years}`}
                </p>
                {e.note && <p className="mt-4 border-t border-border pt-4 text-sm text-muted">{e.note}</p>}
              </div>
            ))}
            <div data-reveal style={delay(2)} className="relative overflow-hidden rounded-3xl bg-accent p-8 text-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/75">Currently</p>
              <p className="mt-4 text-2xl font-medium leading-snug">
                {experience[0].role} at {experience[0].company.match(/\(([^)]+)\)/)?.[1] ?? experience[0].company}
              </p>
              <p className="mt-2 text-sm text-white/80">{profile.availability}</p>
              <div aria-hidden="true" className="absolute -bottom-10 -right-10 size-40 rounded-full border-[18px] border-white/15" />
            </div>
          </div>
        </div>

        {/* Capabilities */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <article key={s.title} data-reveal style={delay(i)} className="spotlight group rounded-3xl border border-border bg-surface p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent-ink">0{i + 1}</span>
                <ArrowIcon className="size-5 text-muted transition-all duration-300 group-hover:rotate-45 group-hover:text-accent" />
              </div>
              <h3 className="mt-10 text-2xl font-medium">{s.title}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ───────────── Work ───────────── */}
      <section id="work" className="border-t border-border bg-surface/40">
        <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36">
          <SectionHeading
            index="02"
            label="Selected work"
            title={
              <>
                Products I&apos;ve <Serif>shipped</Serif>.
              </>
            }
            lead="National government systems, business platforms, SaaS and security tooling. Each has a short case study."
          />

          {/* Featured bento */}
          <div className="mt-16 grid gap-4 md:grid-cols-6">
            {featured.map((p, i) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                data-reveal
                style={delay(i % 2)}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors hover:border-fg/40 ${bento[i % bento.length]}`}
              >
                <div className={`relative md:flex-1 ${coverAspect[i % coverAspect.length]}`}>
                  <ProjectCover project={p} sizes="(min-width: 768px) 66vw, 100vw" />
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {p.category}
                      {p.status && <span className="text-accent-ink"> · {p.status}</span>}
                    </p>
                    <h3 className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted">{p.tagline}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Index of other projects */}
          <div className="mt-24">
            <div data-reveal className="flex items-end justify-between gap-4">
              <h3 className="text-2xl font-medium sm:text-3xl">
                More <Serif>projects</Serif>
              </h3>
              <p className="font-mono text-xs text-muted">{others.length} more</p>
            </div>
            <ul className="mt-8 border-t border-border">
              {others.map((p, i) => (
                <li key={p.slug} data-reveal style={delay(i, 50)}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-border py-5 transition-all hover:bg-surface sm:grid-cols-12 sm:px-4"
                  >
                    <span
                      className="size-3 rounded-full sm:col-span-1"
                      style={{ background: `hsl(${p.hue} 80% 55%)` }}
                      aria-hidden="true"
                    />
                    <span className="sm:col-span-4">
                      <span className="block text-lg font-medium transition-transform duration-300 group-hover:translate-x-1">
                        {p.title}
                      </span>
                      <span className="block text-sm text-muted sm:hidden">{p.category}</span>
                    </span>
                    <span className="hidden font-mono text-xs uppercase tracking-wider text-muted sm:col-span-3 sm:block">
                      {p.category}
                    </span>
                    <span className="hidden truncate text-sm text-muted sm:col-span-3 sm:block">{p.stack.slice(0, 3).join(" · ")}</span>
                    <ArrowIcon className="size-4 justify-self-end text-muted transition-all group-hover:rotate-45 group-hover:text-accent sm:col-span-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              className="group mt-16 flex items-center justify-between rounded-3xl border border-dashed border-border p-8 transition-colors hover:border-accent"
            >
              <span className="text-xl sm:text-2xl">
                More code on <Serif>GitHub</Serif>
              </span>
              <span className="grid size-12 place-items-center rounded-full bg-fg text-bg transition-transform group-hover:rotate-45">
                <ArrowIcon className="size-5" />
              </span>
            </a>
          )}
        </div>
      </section>

      {/* ───────────── Experience ───────────── */}
      <section id="experience" className="mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36">
        <SectionHeading
          index="03"
          label="Experience"
          title={
            <>
              Where I&apos;ve <Serif>made</Serif> an impact.
            </>
          }
        />
        <ol className="mt-16 border-t border-border">
          {experience.map((job, i) => (
            <li
              key={`${job.company}-${job.start}`}
              data-reveal
              style={delay(i)}
              className="grid gap-4 border-b border-border py-10 transition-colors hover:bg-surface/50 md:grid-cols-12 md:px-4"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-sm text-muted">
                  {job.start} — {job.end}
                </p>
                {job.location && <p className="mt-1 text-xs text-muted">{job.location}</p>}
              </div>
              <div className="md:col-span-9">
                <h3 className="text-2xl font-medium">
                  {job.role}{" "}
                  <span className="font-serif italic text-muted">
                    at{" "}
                    {job.href ? (
                      <a href={job.href} target="_blank" rel="noopener noreferrer" className="link-underline">
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </span>
                </h3>
                <ul className="mt-4 space-y-2 text-muted">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                {job.stack && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                    {job.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        {/* Process */}
        <div className="mt-28">
          <p data-reveal className="font-mono text-xs uppercase tracking-[0.2em] text-muted">How I work</p>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <li key={step.title} data-reveal style={delay(i)} className="spotlight bg-bg p-8">
                <span className="font-serif text-6xl italic text-accent">{i + 1}</span>
                <h3 className="mt-6 text-xl font-medium">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Skills */}
        <div className="mt-28 grid gap-10 md:grid-cols-12">
          <p data-reveal className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-3">
            Toolbox
          </p>
          <dl className="space-y-8 md:col-span-9">
            {skills.map((g, i) => (
              <div key={g.group} data-reveal style={delay(i, 60)} className="grid gap-3 sm:grid-cols-4">
                <dt className="font-medium">{g.group}</dt>
                <dd className="sm:col-span-3">
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Credentials ───────────── */}
      <section id="credentials" className="border-t border-border bg-surface/40">
        <div className="mx-auto max-w-6xl px-4 py-28 sm:px-6 sm:py-36">
          <SectionHeading
            index="04"
            label="Credentials"
            title={
              <>
                Certified, <Serif>proven</Serif>, still learning.
              </>
            }
            lead="Awards, certifications and training, with links to verify them where available."
          />
          <div className="mt-16 grid gap-4 lg:grid-cols-5">
            {award && (
              <a
                href={award.href}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-accent p-8 text-white sm:p-10 lg:col-span-2"
              >
                <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full border-[28px] border-white/10" />
                <div aria-hidden="true" className="absolute -bottom-24 -left-10 size-56 rounded-full bg-white/10 blur-2xl" />
                <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-white/80">
                  {award.kind} · {award.year}
                </p>
                <div className="relative mt-16">
                  <p className="font-serif text-8xl italic leading-none">1st</p>
                  <h3 className="mt-4 text-2xl font-medium leading-snug">{award.title}</h3>
                  <p className="mt-3 text-white/85">{award.note}</p>
                  <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                    Verify on {award.issuer}
                    <ArrowIcon className="size-4 transition-transform group-hover:rotate-45" />
                  </p>
                </div>
              </a>
            )}
            <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:col-span-3">
              {certs.map((c, i) => {
                const body = (
                  <>
                    <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      <span>
                        {c.kind}
                        {c.year && ` · ${c.year}`}
                      </span>
                      {c.href && <ArrowIcon className="size-3.5 transition-all group-hover:rotate-45 group-hover:text-accent" />}
                    </p>
                    <p className="mt-3 font-medium leading-snug">{c.title}</p>
                    <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                  </>
                );
                return (
                  <li key={c.title} data-reveal style={delay(i % 2, 60)} className="spotlight bg-bg">
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="group block h-full p-6" aria-label={`${c.title}: verify certificate`}>
                        {body}
                      </a>
                    ) : (
                      <div className="h-full p-6">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Contact ───────────── */}
      <section id="contact" className="relative isolate overflow-hidden border-t border-border">
        <div aria-hidden="true" className="blob absolute left-1/2 top-1/2 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20" />
        <div className="mx-auto max-w-6xl px-4 py-32 text-center sm:px-6 sm:py-44">
          <p data-reveal className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent-ink">05</span> — Contact
          </p>
          <h2 data-reveal style={delay(1)} className="mx-auto mt-6 max-w-4xl text-balance text-5xl font-medium leading-[1.02] tracking-tight sm:text-8xl">
            Have a role in mind? <Serif>Let&apos;s talk.</Serif>
          </h2>
          <p data-reveal style={delay(2)} className="mx-auto mt-8 max-w-lg text-lg text-muted">
            I&apos;m open to full-time roles and interesting projects. Email is the quickest way to reach me, and I
            usually reply within a day.
          </p>
          <div data-reveal style={delay(3)} className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 rounded-full bg-fg py-2 pl-6 pr-2 text-base font-medium text-bg transition-transform hover:scale-[1.03] sm:text-lg"
            >
              {profile.email}
              <span className="grid size-10 place-items-center rounded-full bg-accent text-white transition-transform group-hover:rotate-45">
                <ArrowIcon />
              </span>
            </a>
            <CopyEmail email={profile.email} />
          </div>
        </div>
      </section>
    </>
  );
}
