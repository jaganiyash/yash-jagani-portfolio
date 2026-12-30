import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Some Things I've Built"
          headingId="projects-heading"
          description="A selection of web projects focused on clean design, practical utility, and real-world online presence."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08} className="h-full">
              <article className="surface-card surface-card-hover group flex h-full flex-col overflow-hidden rounded-2xl">
                {/* Thumbnail container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#080d1a]">
                  <ProjectVisual project={project} />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090e1a]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full border border-white/[0.14] bg-[#060913]/75 px-3 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold tracking-tight text-slate-50">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Verified tags only */}
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-400/25 bg-blue-500/10 px-4 py-2.5 text-sm font-medium text-blue-100 transition-colors hover:border-blue-400/45 hover:bg-blue-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
                      >
                        <span>Visit Website</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-white/[0.26] hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
