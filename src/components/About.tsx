import { Code2, Compass, GraduationCap, Lightbulb } from "lucide-react";
import { ABOUT_PARAGRAPHS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const FOCUS_PILLARS = [
  {
    icon: Code2,
    label: "Web Development",
    detail: "Modern responsive interfaces",
  },
  {
    icon: Lightbulb,
    label: "AI & ML",
    detail: "Learning practical intelligence",
  },
  {
    icon: Compass,
    label: "Problem Solving",
    detail: "Building step by step",
  },
] as const;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: About text */}
          <div className="lg:col-span-7">
            <SectionHeader
              index="01"
              eyebrow="Background"
              title="About Me"
              headingId="about-heading"
            />
            <div className="mt-8 space-y-5 text-base leading-[1.75] text-slate-300/90 sm:text-[17px]">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <Reveal key={idx} delay={idx * 0.06}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right column: Abstract visual card (no fake portrait) */}
          <Reveal delay={0.12} className="lg:col-span-5 lg:pt-6">
            <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-blue-500/12 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl"
                aria-hidden="true"
              />

              {/* Geometric monogram emblem */}
              <div className="relative flex items-center gap-4 border-b border-white/[0.08] pb-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-400/25 bg-gradient-to-br from-blue-500/15 to-violet-500/15">
                  <span className="text-xl font-bold tracking-tight text-white">
                    YJ
                    <span className="text-blue-400">.</span>
                  </span>
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-100">
                    Yash Jagani
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-slate-400">
                    <GraduationCap
                      className="h-3.5 w-3.5 text-blue-300"
                      aria-hidden="true"
                    />
                    <span>IIIT Vadodara, India</span>
                  </p>
                </div>
              </div>

              {/* Clean architectural pillar cards */}
              <div className="relative mt-6 space-y-3">
                {FOCUS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 transition-colors hover:border-white/[0.12]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-slate-900/70 text-blue-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-100">
                          {pillar.label}
                        </p>
                        <p className="text-xs text-slate-400">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Subtle decorative bottom note */}
              <p className="relative mt-6 font-mono text-xs text-slate-500">
                Third-Year B.Tech · Computer Science &amp; Engineering
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
