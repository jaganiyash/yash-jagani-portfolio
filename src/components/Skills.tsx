import { Code2, Globe, Sparkles, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const ICON_MAP: Record<SkillCategory["iconName"], typeof Code2> = {
  code: Code2,
  globe: Globe,
  wrench: Wrench,
  sparkles: Sparkles,
};

const ACCENT_MAP: Record<SkillCategory["iconName"], string> = {
  code: "text-blue-300 bg-blue-500/10 border-blue-400/20",
  globe: "text-sky-300 bg-sky-500/10 border-sky-400/20",
  wrench: "text-indigo-300 bg-indigo-500/10 border-indigo-400/20",
  sparkles: "text-violet-300 bg-violet-500/10 border-violet-400/20",
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="My Technical Skills"
          headingId="skills-heading"
          description="Languages, web technologies, tools, and domains I work with and continue exploring through coursework and personal projects."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            const accentClass = ACCENT_MAP[category.iconName];

            return (
              <Reveal key={category.id} delay={idx * 0.06} className="h-full">
                <div className="surface-card surface-card-hover flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accentClass}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-slate-100">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/30 hover:bg-blue-500/[0.07] hover:text-white"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
