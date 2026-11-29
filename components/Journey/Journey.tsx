'use client'

import { JOURNEY_STEPS } from '@/lib/journey'
import { useActiveStep } from '@/hooks/useActiveStep'
import { useLanguage } from '@/components/LanguageProvider'
import PhoneScreen from './PhoneScreen'
import StepCard from './StepCard'

export default function Journey() {
  const { t } = useLanguage()
  const active = useActiveStep('[data-step]')
  const progressPct =
    JOURNEY_STEPS.length > 1
      ? (active / (JOURNEY_STEPS.length - 1)) * 100
      : 0

  function jumpToStep(index: number) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(`step-${index}`)?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'center',
    })
  }

  return (
    <section id="journey" className="w pad pt-10">
      <div className="max-w-[680px]">
        <span className="k-pill">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--teal)' }}
          />
          {t.journey.kicker}
        </span>
        <h2 className="mt-4">
          {t.journey.headingBefore}
          <em>{t.journey.headingEmphasis}</em>
          {t.journey.headingAfter}
        </h2>
        <p className="mt-3 max-w-[540px] text-[17px] leading-relaxed" style={{ color: 'var(--mut)' }}>
          {t.journey.subtitle}
        </p>
      </div>

      <div className="journey-grid mt-10 grid grid-cols-[340px_1fr] gap-12">
        {/* Sticky phone */}
        <div className="phone-col sticky top-[104px] flex flex-col items-center gap-3 self-start">
          <div
            className="phone-frame relative box-border h-[508px] w-[284px] rounded-[44px] p-2.5"
            style={{
              background: 'var(--nv)',
              border: '1px solid var(--dark-line)',
              boxShadow: '0 28px 68px rgba(11, 42, 60, 0.28)',
            }}
          >
            {/* Speaker / camera pill */}
            <div
              aria-hidden="true"
              className="phone-notch pointer-events-none absolute top-4 left-1/2 z-10 h-3.5 w-20 -translate-x-1/2 rounded-full"
              style={{ background: 'var(--nv)' }}
            />
            <PhoneScreen stepIndex={active} />
          </div>

          {/* Step nav pills */}
          <div
            role="group"
            aria-label={t.journey.jumpAria}
            className="phone-pills flex flex-wrap justify-center gap-1 rounded-2xl p-1.5"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            {JOURNEY_STEPS.map((s, i) => {
              const isSelected = i === active
              return (
                <button
                  key={s.label}
                  type="button"
                  aria-label={`${t.journey.goToStep} ${i + 1}: ${s.heading}`}
                  aria-current={isSelected ? 'step' : undefined}
                  onClick={() => jumpToStep(i)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-xl border-0 px-2.5 text-[11px] font-semibold transition-all duration-200"
                  style={{
                    background: isSelected ? 'var(--yel)' : 'transparent',
                    color: isSelected ? '#0B2A3C' : 'var(--ink)',
                  }}
                >
                  <span className="opacity-65">0{i + 1}</span>
                  <span>{s.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Step cards + vertical progress rail */}
        <div className="journey-steps relative flex flex-col gap-5 min-[861px]:pb-[320px]">
          {/* Desktop timeline rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 bottom-[376px] left-[17px] hidden w-[3px] overflow-hidden rounded-full min-[861px]:block"
            style={{ background: 'var(--line)' }}
          >
            <div
              className="w-full rounded-full transition-all duration-300"
              style={{
                height: `${progressPct}%`,
                background: 'linear-gradient(180deg, var(--teal), var(--yel))',
              }}
            />
          </div>

          {JOURNEY_STEPS.map((step, i) => (
            <StepCard
              key={step.label}
              step={step}
              index={i}
              isActive={i === active}
              isPassed={i < active}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .journey-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .phone-col {
            top: 78px !important;
            z-index: 5;
            background: var(--bg);
            padding: 6px 0 8px;
            gap: 8px !important;
          }
          .phone-frame {
            width: 248px !important;
            height: 256px !important;
            border-radius: 30px !important;
            padding: 7px !important;
          }
          .phone-notch {
            top: 10px !important;
            height: 9px !important;
            width: 52px !important;
          }
          .phone-pills {
            max-width: 100%;
            overflow-x: auto;
            flex-wrap: nowrap !important;
          }
          .journey-steps {
            padding-bottom: 40px;
          }
        }
      `}</style>
    </section>
  )
}
