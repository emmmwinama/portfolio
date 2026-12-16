import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { profile, projects } from "@/data/profile";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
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
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"];
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  const facts: [string, string][] = [
    ["Type", project.category],
    ...(project.client ? [["Client", project.client] as [string, string]] : []),
    ...(project.status ? [["Status", project.status] as [string, string]] : []),
    ...(project.role ? [["My role", project.role] as [string, string]] : []),
    ["Built with", project.stack.join(", ")],
  ];

  return (
    <article className="pt-10">
      <Link href="/#work" className="text-[15px] text-muted hover:text-fg">
        ← Back to all work
      </Link>

      <p className="mt-8 flex items-center gap-2 text-[15px] text-muted">
        <span
          aria-hidden="true"
          className="size-2 rounded-full"
          style={{ background: `hsl(${project.hue} 45% 45%)` }}
        />
        {project.category}
      </p>
      <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 max-w-[38rem] text-lg text-muted">{project.tagline}</p>

      <dl className="mt-8 grid max-w-[40rem] gap-y-1.5 rounded-lg border border-rule bg-surface p-5 text-[15px] sm:grid-cols-[8rem_1fr]">
        {facts.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-muted">{k}</dt>
            <dd className="mb-2 sm:mb-0">{v}</dd>
          </div>
        ))}
        {project.links.length > 0 && (
          <>
            <dt className="text-muted">Links</dt>
            <dd className="flex flex-wrap gap-x-4">
              {project.links.map((l) => (
                <a key={l.href} href={l.href} className="prose-link">
                  {l.label}
                </a>
              ))}
            </dd>
          </>
        )}
      </dl>

      {project.image && (
        <figure className="mt-10">
          <div className="relative aspect-[16/10] max-w-3xl overflow-hidden rounded-lg border border-rule bg-mark shadow-[0_12px_30px_-18px_rgba(0,0,0,0.45)]">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-2 text-xs text-muted">
            Screenshot of {project.title}.
          </figcaption>
        </figure>
      )}

      <div className="mt-12 max-w-[38rem] space-y-10">
        <section>
          <h2 className="flex items-center gap-2 font-medium">
            <span aria-hidden="true" className="h-px w-4 bg-accent" />
            Background
          </h2>
          <p className="mt-2">{project.problem}</p>
        </section>
        <section>
          <h2 className="flex items-center gap-2 font-medium">
            <span aria-hidden="true" className="h-px w-4 bg-accent" />
            What I built
          </h2>
          <p className="mt-2">{project.solution}</p>
        </section>
        {project.sections.map((sec) => (
          <section key={sec.title}>
            <h2 className="flex items-center gap-2 font-medium">
              <span aria-hidden="true" className="h-px w-4 bg-accent" />
              {sec.title}
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-accent">
              {sec.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="rounded-lg border border-rule bg-surface p-5 text-muted">
          Questions about this project?{" "}
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(project.title)}`}
            className="prose-link"
          >
            Email me
          </a>
          .
        </p>
      </div>

      <nav
        aria-label="More projects"
        className="mt-16 flex flex-wrap justify-between gap-4 border-t border-rule pt-6 text-[15px]"
      >
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="hover:text-accent">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="hover:text-accent">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}
