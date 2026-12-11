import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

export interface ServiceItem {
  order: number;
  slug: string;
  name: string;
  shortTitle: string;
  summary: string;
  problem: string;
  problemSymptoms: string[];
  businessImpact: string;
  capabilities: string[];
  pipeline: { step: string; detail: string }[];
  outcomes: { label: string; value: string }[];
  stack: string;
}

interface Props {
  services: ServiceItem[];
}

const SIGNAL_META: Record<string, { targetLabel: string; caption: string }> = {
  'datos-bi': {
    targetLabel: 'Base de datos',
    caption: 'Su operación conectada a cifras claras en tiempo real',
  },
  'software-medida': {
    targetLabel: 'Software',
    caption: 'Herramientas diseñadas alrededor de cómo trabaja su equipo',
  },
  'automatizacion-rpa': {
    targetLabel: 'Automatización',
    caption: 'Flujos continuos que eliminan la doble digitación',
  },
  'ia-aplicada': {
    targetLabel: 'IA privada',
    caption: 'Respuestas y resúmenes inmediatos sobre su información',
  },
};

function TargetServiceIcon({ slug }: { slug: string }) {
  switch (slug) {
    case 'datos-bi':
      return (
        <g stroke="#e4c158" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="120" cy="248" rx="15" ry="5.5" />
          <path d="M105 248v20c0 3 6.7 5.5 15 5.5s15-2.5 15-5.5v-20" />
          <path d="M105 258c0 3 6.7 5.5 15 5.5s15-2.5 15-5.5" />
        </g>
      );
    case 'software-medida':
      return (
        <g stroke="#e4c158" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="103" y="244" width="34" height="28" rx="4" />
          <line x1="103" y1="252" x2="137" y2="252" />
          <path d="M113 259l-4 4 4 4" />
          <path d="M127 259l4 4-4 4" />
          <line x1="122" y1="258" x2="118" y2="268" />
        </g>
      );
    case 'automatizacion-rpa':
      return (
        <g stroke="#e4c158" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M132 252a13.5 13.5 0 1 0 1.2 11" />
          <polyline points="128 246 133.5 252 127 255.5" />
          <circle cx="120" cy="258" r="3.6" fill="#e4c158" stroke="none" />
        </g>
      );
    case 'ia-aplicada':
    default:
      return (
        <g stroke="#e4c158" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 241c0 10 6.5 17 17 17-10.5 0-17 7-17 17 0-10-6.5-17-17-17 10.5 0 17-7 17-17Z" />
          <circle cx="120" cy="258" r="2.8" fill="#e4c158" stroke="none" />
        </g>
      );
  }
}

function SidebarSignalVisual({ slug }: { slug: string }) {
  const meta = SIGNAL_META[slug] ?? SIGNAL_META['datos-bi'];

  return (
    <div className="hidden lg:flex lg:flex-1 lg:flex-col lg:justify-between rounded-[10px] border border-[rgba(242,245,250,0.10)] bg-[#0d1322] p-5">
      <div className="flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 240 326"
          className="block h-full max-h-[360px] w-full"
          role="img"
          aria-label={`Animación de señal desde estación de trabajo hacia ${meta.targetLabel}`}
        >
          <defs>
            <linearGradient id="sig-v-beam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5673a3" stopOpacity="0.30" />
              <stop offset="55%" stopColor="#d4af37" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#ecc95c" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Subtle central orbital rings behind the vertical flow */}
          <circle cx="120" cy="158" r="46" fill="none" stroke="rgba(242,245,250,0.05)" strokeWidth="1" />
          <circle cx="120" cy="158" r="26" fill="none" stroke="rgba(212,175,55,0.18)" strokeWidth="1" />
          <circle cx="120" cy="158" r="4" fill="#d4af37" opacity="0.7" />

          {/* Vertical signal conduits: PC -> Center -> Dynamic Service Icon */}
          <path
            d="M 120 92 L 120 226"
            fill="none"
            stroke="url(#sig-v-beam)"
            strokeWidth="1.6"
            strokeDasharray="3 5"
          />
          <path
            d="M 110 92 C 74 134, 74 184, 110 226"
            fill="none"
            stroke="rgba(212,175,55,0.22)"
            strokeWidth="1.15"
          />
          <path
            d="M 130 92 C 166 134, 166 184, 130 226"
            fill="none"
            stroke="rgba(86,115,163,0.28)"
            strokeWidth="1.15"
          />

          {/* Calm continuous downward pulses */}
          <circle r="3.6" fill="#ecc95c">
            <animateMotion dur="3.6s" repeatCount="indefinite" path="M 120 92 L 120 226" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.14;0.86;1" dur="3.6s" repeatCount="indefinite" />
          </circle>
          <circle r="2.6" fill="#e4c158">
            <animateMotion dur="4.6s" begin="1.1s" repeatCount="indefinite" path="M 110 92 C 74 134, 74 184, 110 226" />
            <animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.15;0.85;1" dur="4.6s" repeatCount="indefinite" />
          </circle>
          <circle r="2.4" fill="#92b2e4">
            <animateMotion dur="5.0s" begin="2.1s" repeatCount="indefinite" path="M 130 92 C 166 134, 166 184, 130 226" />
            <animate attributeName="opacity" values="0;0.85;0.85;0" keyTimes="0;0.15;0.85;1" dur="5.0s" repeatCount="indefinite" />
          </circle>

          {/* Top Node: PC / Workstation */}
          <g>
            <text
              x="120"
              y="18"
              textAnchor="middle"
              fill="#8896b0"
              fontSize="11"
              fontWeight="500"
              fontFamily="Satoshi, system-ui, sans-serif"
            >
              Su equipo
            </text>
            <rect
              x="88"
              y="28"
              width="64"
              height="64"
              rx="12"
              fill="#111828"
              stroke="rgba(242,245,250,0.18)"
              strokeWidth="1.25"
            />
            <g stroke="#f2f5fa" strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="104" y="45" width="32" height="21" rx="2.8" />
              <line x1="113" y1="73" x2="127" y2="73" />
              <line x1="120" y1="66" x2="120" y2="73" />
            </g>
          </g>

          {/* Bottom Node: Dynamic Target Icon per selected service */}
          <g>
            <rect
              x="88"
              y="226"
              width="64"
              height="64"
              rx="12"
              fill="#111828"
              stroke="rgba(212,175,55,0.58)"
              strokeWidth="1.4"
            />
            <TargetServiceIcon slug={slug} />
            <text
              x="120"
              y="312"
              textAnchor="middle"
              fill="#e4c158"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="Satoshi, system-ui, sans-serif"
            >
              {meta.targetLabel}
            </text>
          </g>
        </svg>
      </div>

      <p className="mt-3 border-t border-[rgba(242,245,250,0.08)] pt-3 text-center text-[0.82rem] leading-snug text-[#aeb9ce]">
        {meta.caption}
      </p>
    </div>
  );
}

export default function ServiceExplorer({ services }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = services[activeIndex] ?? services[0];

  if (!active) return null;

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      next = (index + 1) % services.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      next = (index - 1 + services.length) % services.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = services.length - 1;
    } else {
      return;
    }

    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="signal-edge rounded-[14px] border border-[rgba(242,245,250,0.12)] bg-[#111828] p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[296px_minmax(0,1fr)]">
        {/* Left sidebar: 2x2 grid on mobile (no sidebar visual), full-height column + tall vertical signal flow on desktop */}
        <div className="flex flex-col gap-4">
          <div
            role="tablist"
            aria-label="Líneas de servicio de Signum & Co."
            className="grid grid-cols-2 gap-2 lg:flex lg:flex-col"
          >
            {services.map((svc, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={svc.slug}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${svc.slug}`}
                  aria-selected={selected}
                  aria-controls={`panel-${svc.slug}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={[
                    'w-full cursor-pointer rounded-[8px] border px-3.5 py-3 text-left transition-colors duration-150',
                    selected
                      ? 'border-[rgba(212,175,55,0.62)] bg-[#0d1322] text-[#f2f5fa]'
                      : 'border-[rgba(242,245,250,0.08)] bg-transparent text-[#aeb9ce] hover:border-[rgba(242,245,250,0.18)] hover:bg-[rgba(242,245,250,0.03)] hover:text-[#f2f5fa] lg:border-transparent',
                  ].join(' ')}
                >
                  <span className="block font-[family-name:var(--f-display)] text-[0.98rem] sm:text-[1.08rem] font-bold leading-snug tracking-[-0.02em]">
                    {svc.shortTitle}
                  </span>
                  <span className="mt-1 hidden sm:block text-[0.82rem] leading-snug text-[#8896b0]">
                    {svc.outcomes[0].value}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dynamic PC -> Service Icon Signal Animation (fills sidebar cleanly on desktop, compact preview on mobile) */}
          <SidebarSignalVisual slug={active.slug} />
        </div>

        {/* Unified darker inset detail panel */}
        <div
          role="tabpanel"
          id={`panel-${active.slug}`}
          aria-labelledby={`tab-${active.slug}`}
          className="rounded-[10px] border border-[rgba(242,245,250,0.10)] bg-[#0d1322] p-5 sm:p-8"
        >
          <div className="border-b border-[rgba(242,245,250,0.10)] pb-6">
            <h2 className="font-[family-name:var(--f-display)] text-[clamp(1.5rem,2.6vw,2.15rem)] font-bold leading-tight tracking-[-0.025em] text-[#f2f5fa]">
              {active.name}
            </h2>
            <p className="mt-3 max-w-[64ch] text-[1rem] leading-relaxed text-[#aeb9ce]">
              {active.summary}
            </p>
          </div>

          {/* Expanded "Fricción que resuelve" + commercial impact */}
          <div className="py-6 border-b border-[rgba(242,245,250,0.10)] grid gap-5">
            <div className="border-l-2 border-[#d4af37] pl-4 grid gap-2.5">
              <h3 className="text-[0.9rem] font-semibold text-[#e4c158]">
                Fricción que resuelve en su operación
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-[#f2f5fa]">
                {active.problem}
              </p>
              <ul className="mt-1 grid gap-2 list-none p-0 m-0">
                {active.problemSymptoms.map((symptom) => (
                  <li
                    key={symptom}
                    className="flex items-start gap-2.5 text-[0.9rem] leading-snug text-[#aeb9ce]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5673a3]"
                    />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[8px] border border-[rgba(242,245,250,0.08)] bg-[#111828] px-4 py-3.5">
              <span className="block text-[0.82rem] font-semibold text-[#f2f5fa]">
                Impacto directo para su empresa
              </span>
              <p className="mt-1 text-[0.92rem] leading-relaxed text-[#aeb9ce]">
                {active.businessImpact}
              </p>
            </div>
          </div>

          {/* 2x2 Capabilities */}
          <div className="py-6 border-b border-[rgba(242,245,250,0.10)]">
            <h3 className="text-[0.9rem] font-semibold text-[#f2f5fa]">
              Cómo lo implementamos
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
              {active.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-[0.92rem] leading-snug text-[#aeb9ce]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4-stage sequential execution pipeline */}
          <div className="py-6 border-b border-[rgba(242,245,250,0.10)]">
            <h3 className="text-[0.9rem] font-semibold text-[#f2f5fa]">
              Ruta de trabajo
            </h3>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 list-none p-0 m-0">
              {active.pipeline.map((node, i) => (
                <li
                  key={node.step}
                  className="border-t border-[rgba(242,245,250,0.16)] pt-3"
                >
                  <span className="block text-[0.82rem] font-medium text-[#e4c158]">
                    Paso {i + 1}
                  </span>
                  <span className="mt-1 block font-[family-name:var(--f-display)] text-[1rem] font-bold text-[#f2f5fa]">
                    {node.step}
                  </span>
                  <span className="mt-1 block text-[0.84rem] leading-snug text-[#aeb9ce]">
                    {node.detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Bottom outcomes + tools as secondary support */}
          <div className="pt-6 grid gap-6">
            <dl className="grid gap-4 sm:grid-cols-3 m-0">
              {active.outcomes.map((out) => (
                <div key={out.label}>
                  <dt className="text-[0.8rem] text-[#8896b0]">{out.label}</dt>
                  <dd className="m-0 mt-1 font-[family-name:var(--f-display)] text-[1.08rem] font-bold text-[#f2f5fa]">
                    {out.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(242,245,250,0.10)] pt-5">
              <p className="text-[0.84rem] text-[#aeb9ce]">
                <span className="text-[#8896b0]">Herramientas de respaldo: </span>
                {active.stack}
              </p>
              <a
                href={`/contacto/?servicio=${active.slug}`}
                className="btn btn-primary w-full sm:w-auto"
              >
                Consultar esta solución
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
