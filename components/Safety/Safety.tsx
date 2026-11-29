'use client'

import { useLanguage } from '@/components/LanguageProvider'
import Pipeline from './Pipeline'

export default function Safety() {
  const { t } = useLanguage()
  const s = t.safety

  return (
    <section id="safety" className="safety-section nvb pad relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(92, 194, 211, 0.16), transparent 68%)' }}
        />
        <div
          className="absolute -bottom-32 left-[-8%] h-[380px] w-[380px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255, 201, 60, 0.11), transparent 68%)' }}
        />
        <div className="safety-grid absolute inset-0 opacity-[0.16]" />
      </div>

      <div className="w relative z-10">
        <div className="max-w-[760px]">
          <span className="k-pill">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: 'var(--yel)', boxShadow: '0 0 12px var(--yel)' }}
            />
            {s.kicker}
          </span>

          <h2 className="mt-5 max-w-[720px]">
            {s.headingBefore}
            <em>{s.headingEmphasis}</em>
            {s.headingAfter}
          </h2>

          <p className="mt-4 max-w-[590px] text-base leading-relaxed text-white/75 sm:text-lg">
            {s.subtitle}
          </p>

          <p
            className="mt-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold tracking-wide"
            style={{ borderColor: 'rgba(255,201,60,.4)', background: 'rgba(255,201,60,.08)', color: 'var(--yel)' }}
          >
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'var(--yel)' }} />
            {s.pilotNotice}
          </p>
        </div>

        {/* Clearly-labelled policy facts — not measured statistics (no unsupported safety counters). */}
        <ul className="mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3 sm:gap-5">
          {s.facts.map((fact, i) => (
            <li key={i} className="safety-fact rounded-[24px] p-6">
              <span
                aria-hidden="true"
                className="mb-3 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold"
                style={{ color: '#0B2A3C', background: 'var(--yel)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="m-0 text-sm leading-relaxed text-white/80 sm:text-[15px]">{fact}</p>
            </li>
          ))}
        </ul>

        <div className="safety-pipeline-panel mt-8 overflow-hidden rounded-[28px] p-5 sm:mt-10 sm:rounded-[32px] sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="safety-overline">{s.pipelineOverline}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {s.pipelineHeading}
              </h3>
            </div>
            <p className="max-w-[300px] text-sm leading-relaxed text-white/60">
              {s.pipelineSubtitle}
            </p>
          </div>
          <Pipeline />
        </div>
      </div>

      <style>{`
        .safety-grid {
          background-image: linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px);
          background-size: 54px 54px;
          mask-image: linear-gradient(to bottom, black, transparent 82%);
        }
        .safety-fact {
          background: linear-gradient(145deg, rgba(255,255,255,.075), rgba(255,255,255,.02));
          border: 1px solid rgba(255,255,255,.12);
        }
        .safety-pipeline-panel {
          background: linear-gradient(145deg, rgba(255,255,255,.075), rgba(255,255,255,.025));
          border: 1px solid rgba(255,255,255,.13);
          box-shadow: 0 24px 70px rgba(0,0,0,.16), inset 0 1px 0 rgba(255,255,255,.06);
          backdrop-filter: blur(18px);
        }
        .safety-overline {
          color: var(--yel);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .14em;
        }
        @media (prefers-reduced-motion: reduce) {
          .safety-grid { mask-image: none; }
        }
      `}</style>
    </section>
  )
}
