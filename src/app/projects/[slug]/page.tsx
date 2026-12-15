import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { profile, projects } from "@/data/profile";
import { ProjectCover } from "@/components/ProjectCover";
import { ArrowIcon, Serif, Tag, delay } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.tagline },
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  // Reading params inside Suspense lets the shared shell render instantly on navigation.
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const meta = [
    ["Category", project.category],
    project.client && ["Client", project.client],
    project.role && ["Role", project.role],
    project.status && ["Status", project.status],
  ].filter(Boolean) as [string, string][];

  return (
    <article>
      {/* Header */}
      <header className="relative isolate overflow-hidden pt-32 sm:pt-40">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-50" />
        <div
          aria-hidden="true"
          className="blob absolute -top-32 right-[-10%] -z-10 size-[520px] rounded-full"
          style={{ background: `hsl(${project.hue} 85% 55% / 0.25)` }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link href="/#work" className="link-underline inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
            ← All work
          </Link>
          <p data-reveal className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent-ink">Case study</span> · {project.category}
          </p>
          <h1 data-reveal style={delay(1)} className="mt-5 max-w-4xl text-balance text-5xl font-medium leading-[1.02] tracking-tight sm:text-7xl">
            {project.title}
          </h1>
          <p data-reveal style={delay(2)} className="mt-6 max-w-2xl text-balance text-xl text-muted">
            {project.tagline}
          </p>

          <div data-reveal style={delay(3)} className="mt-12 flex flex-wrap gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {meta.map(([k, v]) => (
              <div key={k} className="min-w-[180px] flex-1 bg-bg p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{k}</p>
                <p className="mt-1.5 font-medium">{v}</p>
              </div>
            ))}
            <div className="min-w-[240px] flex-[2] bg-bg p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Stack</p>
              <p className="mt-1.5 font-medium">{project.stack.join(" · ")}</p>
            </div>
          </div>

          {project.links.length > 0 && (
            <div data-reveal style={delay(4)} className="mt-6 flex flex-wrap gap-3">
              {project.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                    i === 0 ? "bg-fg text-bg hover:bg-accent hover:text-white" : "border border-border hover:border-fg"
                  }`}
                >
                  {l.label}
                  <ArrowIcon className="size-4 transition-transform group-hover:rotate-45" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div data-reveal className="group mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border sm:aspect-[21/9]">
            <ProjectCover project={project} priority sizes="(min-width: 1152px) 1152px, 100vw" />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="grid gap-16">
          {[
            ["The problem", project.problem],
            ["What I built", project.solution],
          ].map(([title, body]) => (
            <section key={title} data-reveal className="grid gap-4 md:grid-cols-12">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-3 md:pt-2">{title}</h2>
              <p className="text-balance text-2xl leading-snug sm:text-3xl md:col-span-9">{body}</p>
            </section>
          ))}

          {project.sections.map((sec) => (
            <section key={sec.title} data-reveal className="grid gap-6 md:grid-cols-12">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-3 md:pt-2">{sec.title}</h2>
              <ul className="grid gap-3 sm:grid-cols-2 md:col-span-9">
                {sec.items.map((item, i) => (
                  <li key={item} className="spotlight flex gap-4 rounded-2xl border border-border bg-surface p-5">
                    <span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section data-reveal className="grid gap-6 md:grid-cols-12">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-3 md:pt-2">Technology</h2>
            <ul className="flex flex-wrap gap-2 md:col-span-9">
              {project.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </ul>
          </section>
        </div>

        {/* CTA */}
        <div data-reveal className="mt-24 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
          <p className="text-2xl font-medium">
            Want something like this <Serif>built for your team?</Serif>
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
          >
            Get in touch <ArrowIcon />
          </a>
        </div>
      </div>

      {/* Next project */}
      <Link href={`/projects/${next.slug}`} className="group block border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-16 sm:px-6 sm:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Next project</p>
            <p className="mt-3 text-4xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-6xl">
              {next.title}
            </p>
          </div>
          <span className="grid size-16 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:size-20">
            <ArrowIcon className="size-6" />
          </span>
        </div>
      </Link>
    </article>
  );
}
