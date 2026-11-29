import type { JourneyStep } from '@/lib/journey'

interface Props { step: JourneyStep; index: number; isActive: boolean }

export default function StepCard({ step, index, isActive }: Props) {
  return (
    <div data-step style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div style={{ opacity: isActive ? 1 : 0.5, width: '100%', boxSizing: 'border-box', background: isActive ? 'var(--card)' : 'transparent', border: isActive ? '2px solid var(--yel)' : '2px solid var(--line)', borderRadius: 24, padding: 28, transition: 'opacity .3s, border-color .3s, background .3s' }}>
        <em style={{ font: '600 12px var(--font-inter,sans-serif)', fontStyle: 'normal', letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--teal)' }}>
          Step 0{index + 1} · {step.label}
        </em>
        <h3 style={{ fontSize: 28, margin: '6px 0 10px' }}>{step.heading}</h3>
        <p style={{ margin: 0, color: 'var(--mut)' }}>{step.body}</p>
      </div>
    </div>
  )
}
