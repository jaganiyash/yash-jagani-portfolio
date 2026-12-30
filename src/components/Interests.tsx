import { Brain, Compass, Cpu, Layers, Terminal } from "lucide-react";
import { INTERESTS, type InterestItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const ICON_MAP: Record<InterestItem["iconName"], typeof Layers> = {
  layers: Layers,
  brain: Brain,
  cpu: Cpu,
  terminal: Terminal,
  compass: Compass,
};

export function Interests() {
  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="relative py-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          eyebrow="Focus Areas"
          title="What I'm Interested In"
          headingId="interests-heading"
          description="Topics that keep me curious and guide the projects I choose to learn from and build."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INTERESTS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <div className="surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-blue-300 transition-colors duration-200 group-hover:border-blue-400/30 group-hover:bg-blue-500/10 group-hover:text-blue-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
