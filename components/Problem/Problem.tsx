'use client'
import { useReveal } from '@/hooks/useReveal'

const CARDS = [
  {
    kicker: 'Unknown drivers',
    worry:  '\u201cWho is actually driving my child?\u201d',
    answer: 'SchoolRide: every driver is identity-verified and checked before the first ride.',
  },
  {
    kicker: 'No updates',
    worry:  '\u201cDid they get there yet?\u201d',
    answer: 'SchoolRide: pickup and drop-off alerts, straight to your phone.',
  },
  {
    kicker: 'Rigid plans',
    worry:  '\u201cOne late driver wrecks the week.\u201d',
    answer: 'SchoolRide: preferred drivers and flexible scheduling.',
  },
]

export default function Problem() {
  const gridRef = useReveal<HTMLDivElement>({ stagger: 90 })

  return (
    <section id="problem" className="w pad">
      <span className="k">{'// 01 The problem'}</span>
      <h2 style={{ marginTop: 10, maxWidth: 760 }}>
        Why is the school run still a <em>gamble</em>?
      </h2>
      <div
        ref={gridRef}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginTop: 40 }}
      >
        {CARDS.map(({ kicker, worry, answer }) => (
          <div
            key={kicker}
            style={{ background: 'var(--card)', border: '2px solid var(--line)', borderRadius: 24, padding: 28, transition: 'transform .25s, border-color .25s' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'var(--yel)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'var(--line)' }}
          >
            <span className="k">{kicker}</span>
            <s style={{ display: 'block', color: 'var(--mut)', fontSize: 14, margin: '10px 0 6px' }}>{worry}</s>
            <p style={{ margin: 0, fontWeight: 500 }}>{answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
