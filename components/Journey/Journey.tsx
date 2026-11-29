'use client'
import { JOURNEY_STEPS } from '@/lib/journey'
import { useActiveStep } from '@/hooks/useActiveStep'
import PhoneScreen from './PhoneScreen'
import StepCard from './StepCard'

export default function Journey() {
  const active = useActiveStep('[data-step]')

  return (
    <section id="journey" className="w pad" style={{ paddingTop: 40 }}>
      <span className="k">{'// 02 The journey'}</span>
      <h2 style={{ marginTop: 10 }}>How does one school day <em>unfold</em>?</h2>
      <p style={{ color: 'var(--mut)', maxWidth: 560 }}>Scroll to follow Amani&apos;s ride. The phone shows what a parent sees at each step.</p>

      <div className="journey-grid" style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 56, marginTop: 48 }}>
        {/* Sticky phone */}
        <div className="phone-col" style={{ position: 'sticky', top: 120, alignSelf: 'start', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 300, height: 580, boxSizing: 'border-box', borderRadius: 44, background: 'var(--nv)', padding: 11, boxShadow: '0 24px 60px #0b2a3c40' }}>
            <PhoneScreen stepIndex={active} />
          </div>
          {/* Step nav buttons */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            {JOURNEY_STEPS.map((s, i) => (
              <button
                key={s.label}
                type="button"
                aria-label={`Go to step ${i + 1}: ${s.heading}`}
                onClick={() => document.querySelectorAll('[data-step]')[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                style={{ border: 0, borderRadius: 8, padding: '10px 12px', background: i === active ? 'var(--yel)' : 'var(--line)', color: i === active ? '#0B2A3C' : 'var(--ink)', font: '600 11px var(--font-inter,sans-serif)', cursor: 'pointer', minHeight: 40, transition: 'background .2s, color .2s' }}
              >
                0{i + 1} {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step cards */}
        <div>
          {JOURNEY_STEPS.map((step, i) => (
            <StepCard key={step.label} step={step} index={i} isActive={i === active} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .journey-grid { grid-template-columns: 1fr !important; gap: 0 !important; }
          .phone-col { top: 92px !important; z-index: 5; background: var(--bg); padding: 8px 0; }
          .phone-col > div:first-child { width: 210px !important; height: 400px !important; border-radius: 34px !important; }
        }
      `}</style>
    </section>
  )
}
