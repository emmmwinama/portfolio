import Image from "next/image";
import type { Project } from "@/data/profile";

/**
 * Visual cover for a project. Uses the screenshot when there is one,
 * otherwise renders a generated, on-brand cover from the project's hue.
 */
export function ProjectCover({
  project,
  sizes = "(min-width: 1024px) 640px, 100vw",
  priority,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
}) {
  const h = project.hue;

  if (project.image) {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ background: `hsl(${h} 30% 12%)` }}>
        <div className="absolute inset-x-[8%] top-[12%] bottom-[-10%] overflow-hidden rounded-t-xl border border-white/10 shadow-2xl transition-transform duration-700 group-hover:-translate-y-2">
          <Image src={project.image} alt="" fill sizes={sizes} priority={priority} className="object-cover object-top" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="@container absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 0% 0%, hsl(${h} 85% 58% / 0.55), transparent 55%),
                     radial-gradient(90% 80% at 100% 100%, hsl(${(h + 40) % 360} 80% 45% / 0.45), transparent 60%),
                     hsl(${h} 25% 9%)`,
      }}
    >
      {/* Fine grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Abstract app window */}
      <div className="absolute right-[-6%] top-[48%] w-[58%] rotate-[-6deg] rounded-xl border border-white/15 bg-white/[0.07] p-3 backdrop-blur-sm transition-transform duration-700 group-hover:rotate-[-3deg] group-hover:-translate-y-2">
        <div className="flex gap-1">
          <span className="size-1.5 rounded-full bg-white/40" />
          <span className="size-1.5 rounded-full bg-white/40" />
          <span className="size-1.5 rounded-full bg-white/40" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="col-span-1 space-y-1.5">
            {[70, 90, 55, 80].map((w, i) => (
              <div key={i} className="h-1.5 rounded-full bg-white/25" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="col-span-2 space-y-2">
            <div className="flex h-12 items-end gap-1">
              {[40, 65, 50, 85, 60, 95, 75].map((v, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: `${v}%`, background: `hsl(${h} 90% 65% / 0.75)` }} />
              ))}
            </div>
            <div className="h-1.5 w-3/4 rounded-full bg-white/20" />
            <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
      {/* Wordmark */}
      <span className="absolute left-[7%] top-[10%] max-w-[60%] font-serif text-[clamp(1.75rem,9cqw,4.5rem)] italic leading-[0.95] text-white/90">
        {project.title}
      </span>
    </div>
  );
}
