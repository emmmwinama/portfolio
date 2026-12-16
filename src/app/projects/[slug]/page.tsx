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
    <article className="pt-16">
      <Link href="/#work" className="text-[15px] text-muted hover:text-fg">
        ← Back to all work
      </Link>

      <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{project.category}</p>
      <h1 className="mt-3 font-serif text-5xl leading-[1.02] sm:text-7xl">
        {project.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{project.tagline}</p>

      <dl className="mt-8 grid max-w-[40rem] gap-y-1.5 spotlight rounded-3xl border border-rule bg-surface p-7 text-[15px] sm:grid-cols-[8rem_1fr]">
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
          <div className="relative aspect-[16/10] max-w-3xl overflow-hidden rounded-3xl border border-rule bg-surface-2">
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
          <h2 className="font-serif text-3xl">
            Background
          </h2>
          <p className="mt-2">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl">
            What I built
          </h2>
          <p className="mt-2">{project.solution}</p>
        </section>
        {project.sections.map((sec) => (
          <section key={sec.title}>
            <h2 className="font-serif text-3xl">
              {sec.title}
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
              {sec.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="rounded-3xl border border-rule bg-surface p-7 text-muted">
          For further information about this project, please{" "}
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent(project.title)}`}
            className="prose-link"
          >
            contact me by email
          </a>
          .
        </p>
      </div>

      <nav
        aria-label="More projects"
        className="mt-16 flex flex-wrap justify-between gap-4 border-t border-rule pt-6 text-[15px]"
      >
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="link-underline">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="link-underline">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  );
}
