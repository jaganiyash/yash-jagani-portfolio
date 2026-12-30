import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.id === "campusiq") {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
    );
  }

  if (project.id === "ikhodal-fashion") {
    return (
      <div
        role="img"
        aria-label={project.imageAlt}
        className="relative h-full w-full overflow-hidden bg-[#060913] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        <svg
          viewBox="0 0 640 400"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="kf-glow" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
              <stop offset="48%" stopColor="#1E293B" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#060913" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="kf-metal" x1="220" y1="80" x2="420" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#64748B" stopOpacity="0.55" />
              <stop offset="68%" stopColor="#94A3B8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="kf-dial" x1="240" y1="120" x2="400" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="55%" stopColor="#070B14" />
              <stop offset="100%" stopColor="#0C162B" />
            </linearGradient>
            <linearGradient id="kf-sheen" x1="230" y1="110" x2="350" y2="230" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="kf-strap" x1="280" y1="0" x2="360" y2="400" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0B1120" />
              <stop offset="50%" stopColor="#1E293B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#060913" />
            </linearGradient>
          </defs>

          <rect width="640" height="400" fill="#060913" />
          <ellipse cx="320" cy="195" rx="280" ry="185" fill="url(#kf-glow)" />

          {/* Subtle architectural horizon rings */}
          <circle cx="320" cy="200" r="168" stroke="#60A5FA" strokeOpacity="0.08" strokeWidth="1" />
          <circle cx="320" cy="200" r="218" stroke="#94A3B8" strokeOpacity="0.05" strokeWidth="1" />
          <line x1="60" y1="200" x2="152" y2="200" stroke="#60A5FA" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="488" y1="200" x2="580" y2="200" stroke="#60A5FA" strokeOpacity="0.14" strokeWidth="1" />

          {/* Watch strap silhouettes */}
          <rect x="278" y="0" width="84" height="106" rx="10" fill="url(#kf-strap)" stroke="#475569" strokeOpacity="0.22" />
          <rect x="278" y="294" width="84" height="106" rx="10" fill="url(#kf-strap)" stroke="#475569" strokeOpacity="0.22" />
          <line x1="298" y1="0" x2="298" y2="96" stroke="#94A3B8" strokeOpacity="0.14" />
          <line x1="342" y1="0" x2="342" y2="96" stroke="#94A3B8" strokeOpacity="0.14" />
          <line x1="298" y1="304" x2="298" y2="400" stroke="#94A3B8" strokeOpacity="0.14" />
          <line x1="342" y1="304" x2="342" y2="400" stroke="#94A3B8" strokeOpacity="0.14" />

          {/* Lugs and crown */}
          <path d="M266 108L282 96H358L374 108" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M266 292L282 304H358L374 292" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="2" />
          <rect x="421" y="186" width="12" height="28" rx="4" fill="#64748B" fillOpacity="0.65" stroke="#CBD5E1" strokeOpacity="0.4" />

          {/* Outer brushed bezel */}
          <circle cx="320" cy="200" r="104" fill="#0B1120" stroke="url(#kf-metal)" strokeWidth="4" />
          <circle cx="320" cy="200" r="92" fill="url(#kf-dial)" stroke="#94A3B8" strokeOpacity="0.22" strokeWidth="1.2" />

          {/* Minimal hour indices */}
          <g stroke="#E2E8F0" strokeLinecap="round">
            <line x1="320" y1="118" x2="320" y2="132" strokeWidth="2.4" strokeOpacity="0.85" />
            <line x1="320" y1="268" x2="320" y2="282" strokeWidth="2" strokeOpacity="0.6" />
            <line x1="238" y1="200" x2="252" y2="200" strokeWidth="2" strokeOpacity="0.6" />
            <line x1="388" y1="200" x2="402" y2="200" strokeWidth="2" strokeOpacity="0.6" />
            <line x1="361" y1="129" x2="356" y2="138" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="391" y1="159" x2="382" y2="164" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="391" y1="241" x2="382" y2="236" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="361" y1="271" x2="356" y2="262" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="279" y1="271" x2="284" y2="262" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="249" y1="241" x2="258" y2="236" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="249" y1="159" x2="258" y2="164" strokeWidth="1.4" strokeOpacity="0.45" />
            <line x1="279" y1="129" x2="284" y2="138" strokeWidth="1.4" strokeOpacity="0.45" />
          </g>

          {/* Subtle sub-dial & hands */}
          <circle cx="320" cy="236" r="18" stroke="#60A5FA" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="320" y1="200" x2="282" y2="168" stroke="#F8FAFC" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.92" />
          <line x1="320" y1="200" x2="368" y2="152" stroke="#E2E8F0" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.88" />
          <line x1="320" y1="208" x2="320" y2="128" stroke="#60A5FA" strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.75" />
          <circle cx="320" cy="200" r="4.5" fill="#0B1120" stroke="#E2E8F0" strokeWidth="1.8" />

          {/* Sapphire crystal reflection */}
          <path d="M235 168C252 128 292 108 334 112C298 134 268 164 248 206C236 196 232 182 235 168Z" fill="url(#kf-sheen)" />

          {/* Subtle floating frame accents */}
          <rect x="64" y="96" width="128" height="72" rx="14" fill="#0F172A" fillOpacity="0.32" stroke="#94A3B8" strokeOpacity="0.1" />
          <rect x="448" y="232" width="128" height="72" rx="14" fill="#0F172A" fillOpacity="0.32" stroke="#94A3B8" strokeOpacity="0.1" />
          <line x1="84" y1="122" x2="156" y2="122" stroke="#60A5FA" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
          <line x1="84" y1="140" x2="132" y2="140" stroke="#94A3B8" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
          <line x1="468" y1="258" x2="540" y2="258" stroke="#A78BFA" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
          <line x1="468" y1="276" x2="516" y2="276" stroke="#94A3B8" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={project.imageAlt}
      className="relative h-full w-full overflow-hidden bg-[#060913] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    >
      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="ai-glow" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#F5D08A" stopOpacity="0.18" />
            <stop offset="46%" stopColor="#8B5CF6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ai-gold-1" x1="180" y1="90" x2="460" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.92" />
            <stop offset="32%" stopColor="#D6B06A" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#8F6B32" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="ai-gold-2" x1="260" y1="120" x2="490" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#A67C3D" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="ai-gem" x1="300" y1="180" x2="340" y2="262" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0E7FF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <rect width="640" height="400" fill="#060913" />
        <ellipse cx="320" cy="200" rx="300" ry="190" fill="url(#ai-glow)" />

        {/* Soft silk wave lines */}
        <path d="M-20 315C110 250 230 335 370 278C490 228 575 268 670 222" stroke="#D6B06A" strokeOpacity="0.1" strokeWidth="1.2" />
        <path d="M-20 340C130 275 250 355 390 302C510 256 590 294 670 248" stroke="#A78BFA" strokeOpacity="0.09" strokeWidth="1" />

        {/* Sculpted interlocking gold bangles */}
        <ellipse cx="268" cy="212" rx="104" ry="86" transform="rotate(-18 268 212)" stroke="url(#ai-gold-1)" strokeWidth="11" />
        <ellipse cx="268" cy="212" rx="104" ry="86" transform="rotate(-18 268 212)" stroke="#FFFBEB" strokeOpacity="0.28" strokeWidth="1.2" />

        <ellipse cx="378" cy="202" rx="96" ry="78" transform="rotate(20 378 202)" stroke="url(#ai-gold-2)" strokeWidth="7" />
        <ellipse cx="378" cy="202" rx="96" ry="78" transform="rotate(20 378 202)" stroke="#FEF3C7" strokeOpacity="0.22" strokeWidth="1" />

        {/* Delicate pendant necklace silhouette */}
        <path d="M236 0C258 102 288 158 320 184C352 158 382 102 404 0" stroke="url(#ai-gold-1)" strokeOpacity="0.65" strokeWidth="1.8" />
        <circle cx="320" cy="188" r="5" fill="#FDE68A" fillOpacity="0.88" />
        <path d="M320 198L344 232L320 266L296 232L320 198Z" fill="url(#ai-gem)" stroke="url(#ai-gold-1)" strokeWidth="2.5" />
        <path d="M320 208L335 232L320 256L305 232L320 208Z" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />

        {/* Subtle sparkle points */}
        <g fill="#FEF3C7">
          <path d="M188 112L190 120L198 122L190 124L188 132L186 124L178 122L186 120L188 112Z" fillOpacity="0.7" />
          <path d="M472 126L473.5 132L479.5 133.5L473.5 135L472 141L470.5 135L464.5 133.5L470.5 132L472 126Z" fillOpacity="0.55" />
          <circle cx="436" cy="292" r="2.2" fillOpacity="0.45" />
          <circle cx="152" cy="264" r="1.8" fillOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}
