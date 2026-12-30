import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Academic Path"
          title="My Education"
          headingId="education-heading"
          description="My formal foundation in computer science and software engineering."
        />

        <div className="relative mt-12 pl-7 sm:pl-10">
          {/* Vertical timeline rail */}
          <div
            className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-blue-400/60 via-violet-400/30 to-transparent sm:left-[9px]"
            aria-hidden="true"
          />

          {EDUCATION.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className="relative">
              {/* Timeline marker dot */}
              <div
                className="absolute top-7 -left-7 flex h-4 w-4 items-center justify-center rounded-full border border-blue-400/50 bg-[#060913] sm:-left-10 sm:h-5 sm:w-5"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-blue-400 to-violet-400" />
              </div>

              <article className="surface-card surface-card-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-1 font-mono text-xs font-medium text-blue-200">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.status}</span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-blue-300/90">
                      {item.branch}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                    <MapPin className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <p className="text-sm font-medium text-slate-200 sm:text-base">
                    {item.institution}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Building strong fundamentals in computer science while exploring web development, artificial intelligence, and machine learning.
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
