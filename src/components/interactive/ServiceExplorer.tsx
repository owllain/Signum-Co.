import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import ServiceSignalCanvas from './ServiceSignalCanvas';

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

          {/* Full-height 3D isometric interactive architecture canvas (desktop only) */}
          <ServiceSignalCanvas slug={active.slug} />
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
