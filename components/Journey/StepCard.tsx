import type { JourneyStep } from '@/lib/journey'

interface Props {
  step: JourneyStep
  index: number
  isActive: boolean
  isPassed: boolean
}

export default function StepCard({ step, index, isActive, isPassed }: Props) {
  return (
    <div
      id={`step-${index}`}
      data-step
      className="journey-step-wrap relative flex items-center min-[861px]:pl-12"
    >
      {/* Timeline node on desktop */}
      <span
        aria-hidden="true"
        className="absolute left-0 z-[2] hidden h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 min-[861px]:flex"
        style={{
          background: isActive || isPassed ? 'var(--yel)' : 'var(--card)',
          color: isActive || isPassed ? '#0B2A3C' : 'var(--mut)',
          border: isActive
            ? '2px solid #0B2A3C'
            : isPassed
              ? '2px solid var(--yel)'
              : '1px solid var(--line)',
          boxShadow: isActive ? '0 0 0 6px rgba(255, 201, 60, 0.22)' : 'none',
        }}
      >
        0{index + 1}
      </span>

      <article
        className="w-full rounded-[22px] p-5 transition-all duration-300 sm:p-6"
        style={{
          opacity: isActive ? 1 : 0.56,
          background: isActive ? 'var(--card)' : 'var(--glass-bg)',
          border: isActive ? '2px solid var(--yel)' : '1px solid var(--line)',
          boxShadow: isActive ? 'var(--card-shadow-hover)' : 'none',
          transform: isActive ? 'translateX(4px)' : 'translateX(0)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase"
            style={{
              background: isActive ? 'var(--yel)' : 'var(--tint-teal)',
              color: isActive ? '#0B2A3C' : 'var(--teal)',
            }}
          >
            Step 0{index + 1} &middot; {step.label}
          </span>

          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--line)',
              color: 'var(--mut)',
            }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: isActive ? 'var(--teal)' : 'var(--line)' }}
            />
            {step.time}
          </span>
        </div>

        <h3 className="mt-3 text-[21px] sm:text-[24px]">{step.heading}</h3>
        <p className="mt-1.5 mb-0 text-[15px] leading-relaxed" style={{ color: 'var(--mut)' }}>
          {step.body}
        </p>
      </article>
    </div>
  )
}
