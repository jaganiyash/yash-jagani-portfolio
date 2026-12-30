import { Reveal } from "@/components/Reveal";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  headingId,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <Reveal
      className={
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"
      }
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs tracking-wider uppercase text-blue-300/90 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="text-slate-500">{index}</span>
        <span className="h-px w-6 bg-blue-400/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
