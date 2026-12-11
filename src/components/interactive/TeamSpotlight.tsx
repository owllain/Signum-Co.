import { useEffect, useState } from 'react';

export interface TeamMember {
  order: number;
  name: string;
  role: string;
  focus: string;
  bio: string;
  linkedin: string;
  initials: string;
}

interface Props {
  members: TeamMember[];
}

function PortraitPlaceholder({
  initials,
  name,
  role,
}: {
  initials: string;
  name: string;
  role: string;
}) {
  return (
    /* avoid-ai-design-ignore: K3 */
    <div
      className="relative flex aspect-[4/4.6] w-full flex-col items-center justify-center overflow-hidden rounded-[14px] border border-[rgba(212,175,55,0.30)] bg-[rgba(23,33,54,0.48)] backdrop-blur-md shadow-[0_20px_50px_rgba(4,7,14,0.45),inset_0_1px_0_rgba(242,245,250,0.16)]"
      role="img"
      aria-label={`Retrato temporal de ${name}`}
    >
      {/* Subtle luminous glass sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(145deg, rgba(242,245,250,0.08) 0%, rgba(86,115,163,0.06) 42%, rgba(212,175,55,0.06) 100%)',
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 320 368"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="portrait-glow" cx="50%" cy="36%" r="55%">
            <stop offset="0%" stopColor="#5673a3" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#172136" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#0d1322" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="320" height="368" fill="url(#portrait-glow)" />

        <circle
          cx="160"
          cy="142"
          r="94"
          stroke="rgba(212,175,55,0.24)"
          strokeWidth="1"
        />
        <circle
          cx="160"
          cy="142"
          r="66"
          stroke="rgba(242,245,250,0.10)"
          strokeWidth="1"
        />

        {/* Architectural person silhouette */}
        <circle
          cx="160"
          cy="126"
          r="34"
          fill="rgba(17,24,40,0.85)"
          stroke="rgba(212,175,55,0.62)"
          strokeWidth="1.5"
        />
        <path
          d="M92 254 C92 208, 122 182, 160 182 C198 182, 228 208, 228 254 L228 278 L92 278 Z"
          fill="rgba(17,24,40,0.85)"
          stroke="rgba(242,245,250,0.22)"
          strokeWidth="1.5"
        />

        <text
          x="160"
          y="133"
          textAnchor="middle"
          fill="#e4c158"
          fontSize="20"
          fontWeight="700"
          fontFamily="Cabinet Grotesk, system-ui, sans-serif"
          letterSpacing="-0.02em"
        >
          {initials}
        </text>
      </svg>

      {/* Glass caption strip at bottom of portrait card */}
      <div className="absolute inset-x-0 bottom-0 border-t border-[rgba(242,245,250,0.14)] bg-[rgba(10,15,26,0.68)] px-5 py-4 backdrop-blur-md">
        <span className="block font-[family-name:var(--f-display)] text-[1.12rem] font-bold text-[#f2f5fa]">
          {name}
        </span>
        <span className="mt-0.5 block text-[0.82rem] text-[#aeb9ce]">
          {role}
        </span>
      </div>
    </div>
  );
}

export default function TeamSpotlight({ members }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = members[activeIndex] ?? members[0];

  useEffect(() => {
    if (members.length <= 1 || paused) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % members.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [members.length, paused]);

  if (!active) return null;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + members.length) % members.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % members.length);

  return (
    <div
      className="signal-edge rounded-[14px] border border-[rgba(242,245,250,0.12)] bg-[#111828] p-5 sm:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
        {/* Left: Editorial profile + footer link below divider line */}
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 border-b border-[rgba(242,245,250,0.10)] pb-4">
              <span className="text-[0.88rem] font-medium text-[#e4c158]">
                {active.role}
              </span>
              <div className="flex shrink-0 items-center gap-2">
                <span className="tabular mr-1 whitespace-nowrap text-[0.82rem] text-[#8896b0]">
                  {activeIndex + 1} / {members.length}
                </span>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Colaborador anterior"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(242,245,250,0.16)] bg-transparent text-[#f2f5fa] transition-colors hover:border-[#d4af37] hover:text-[#e4c158]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente colaborador"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border border-[rgba(242,245,250,0.16)] bg-transparent text-[#f2f5fa] transition-colors hover:border-[#d4af37] hover:text-[#e4c158]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

            <div>
              <h2 className="font-[family-name:var(--f-display)] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.028em] text-[#f2f5fa]">
                {active.name}
              </h2>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-[#f2f5fa]">
                {active.focus}
              </p>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-[#aeb9ce]">
                {active.bio}
              </p>
            </div>
          </div>

          {/* Card footer: clean divider line + inline LinkedIn link (as before) */}
          <div className="border-t border-[rgba(242,245,250,0.10)] pt-4">
            <a
              href={active.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.92rem] font-medium text-[#f2f5fa] transition-colors hover:text-[#e4c158]"
              aria-label={`Ver perfil de LinkedIn de ${active.name}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>Verificar trayectoria en LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right: Featured glass portrait card */}
        <div className="mx-auto w-full max-w-[360px] lg:max-w-none">
          <PortraitPlaceholder
            initials={active.initials}
            name={active.name}
            role={active.role}
          />
        </div>
      </div>
    </div>
  );
}
