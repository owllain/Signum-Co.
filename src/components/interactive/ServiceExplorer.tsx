import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

export interface ServiceItem {
  order: number;
  slug: string;
  name: string;
  shortTitle: string;
  summary: string;
  problem: string;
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
    <div className="signal-edge rounded-[14px] border border-[rgba(238,241,247,0.10)] bg-[#0d111b] p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
        {/* Vertical tablist — inspired by P1 ModelSwitcher, zero badge spam */}
        <div
          role="tablist"
          aria-label="Líneas de servicio de Signum & Co."
          className="flex flex-col gap-2"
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
                  'w-full cursor-pointer rounded-[8px] border px-4 py-3.5 text-left transition-colors duration-150',
                  selected
                    ? 'border-[rgba(201,162,39,0.55)] bg-[#090c14] text-[#eef1f7]'
                    : 'border-transparent bg-transparent text-[#9aa5ba] hover:border-[rgba(238,241,247,0.10)] hover:bg-[rgba(238,241,247,0.03)] hover:text-[#eef1f7]',
                ].join(' ')}
              >
                <span className="block font-[family-name:var(--f-display)] text-[1.08rem] font-bold leading-snug tracking-[-0.02em]">
                  {svc.shortTitle}
                </span>
                <span className="mt-1 block text-[0.84rem] leading-snug text-[#7e8ba3]">
                  {svc.outcomes[0].value}
                </span>
              </button>
            );
          })}
        </div>

        {/* Unified darker inset detail panel — clean layer contrast, never nested glass */}
        <div
          role="tabpanel"
          id={`panel-${active.slug}`}
          aria-labelledby={`tab-${active.slug}`}
          className="rounded-[10px] border border-[rgba(238,241,247,0.08)] bg-[#090c14] p-5 sm:p-8"
        >
          <div className="border-b border-[rgba(238,241,247,0.08)] pb-6">
            <h2 className="font-[family-name:var(--f-display)] text-[clamp(1.55rem,2.6vw,2.1rem)] font-bold leading-tight tracking-[-0.025em] text-[#eef1f7]">
              {active.name}
            </h2>
            <p className="mt-3 max-w-[62ch] text-[1rem] leading-relaxed text-[#9aa5ba]">
              {active.summary}
            </p>
            <p className="mt-4 border-l-2 border-[#c9a227] pl-3.5 text-[0.92rem] leading-relaxed text-[#eef1f7]">
              <span className="text-[#9aa5ba]">Fricción que resuelve: </span>
              {active.problem}
            </p>
          </div>

          {/* 2x2 Capabilities */}
          <div className="py-6 border-b border-[rgba(238,241,247,0.08)]">
            <h3 className="text-[0.88rem] font-semibold text-[#eef1f7]">
              Alcance técnico incluido
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 list-none p-0 m-0">
              {active.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-[0.92rem] leading-snug text-[#9aa5ba]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a227]"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4-stage sequential execution pipeline */}
          <div className="py-6 border-b border-[rgba(238,241,247,0.08)]">
            <h3 className="text-[0.88rem] font-semibold text-[#eef1f7]">
              Secuencia de implementación
            </h3>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 list-none p-0 m-0">
              {active.pipeline.map((node, i) => (
                <li
                  key={node.step}
                  className="border-t border-[rgba(238,241,247,0.14)] pt-3"
                >
                  <span className="block text-[0.82rem] font-medium text-[#d8b649]">
                    Paso {i + 1}
                  </span>
                  <span className="mt-1 block font-[family-name:var(--f-display)] text-[1rem] font-bold text-[#eef1f7]">
                    {node.step}
                  </span>
                  <span className="mt-1 block text-[0.84rem] leading-snug text-[#9aa5ba]">
                    {node.detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Bottom outcomes + stack */}
          <div className="pt-6 grid gap-6">
            <dl className="grid gap-4 sm:grid-cols-3 m-0">
              {active.outcomes.map((out) => (
                <div key={out.label}>
                  <dt className="text-[0.8rem] text-[#7e8ba3]">{out.label}</dt>
                  <dd className="m-0 mt-1 font-[family-name:var(--f-display)] text-[1.08rem] font-bold text-[#eef1f7]">
                    {out.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(238,241,247,0.08)] pt-5">
              <p className="text-[0.84rem] text-[#9aa5ba]">
                <span className="text-[#7e8ba3]">Tecnologías habituales: </span>
                {active.stack}
              </p>
              <a
                href={`/contacto/?servicio=${active.slug}`}
                className="btn btn-primary"
              >
                Consultar esta línea
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
