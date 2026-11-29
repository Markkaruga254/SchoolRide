'use client'

import { useReveal } from '@/hooks/useReveal'

const CARDS = [
  {
    kicker: 'Unknown drivers & riders',
    worry: '\u201cWho is actually taking my child to school?\u201d',
    answer:
      'Every driver and boda rider is identity-verified and checked before the first ride.',
    accent: 'yel',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3L19 6V11.5C19 16 16 19.6 12 21C8 19.6 5 16 5 11.5V6L12 3Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12L11.2 13.7L14.8 10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    kicker: 'No updates',
    worry: '\u201cDid they get there yet?\u201d',
    answer:
      'Pickup and school-gate drop-off alerts arrive straight on your phone.',
    accent: 'teal',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.73 21a2 2 0 0 1-3.46 0"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    kicker: 'Rigid plans',
    worry: '\u201cOne late driver wrecks the week.\u201d',
    answer:
      'Save preferred drivers and adjust recurring school runs when plans shift.',
    accent: 'yel',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M8 3V7M16 3V7M3 10H21"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
] as const

export default function Problem() {
  const gridRef = useReveal<HTMLDivElement>({ stagger: 90 })

  return (
    <section id="problem" className="w pad">
      <div className="max-w-[780px]">
        <span className="k-pill">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--teal)' }}
          />
          01 &middot; The problem
        </span>
        <h2 className="mt-4">
          Why is the school run still a <em>gamble</em>?
        </h2>
        <p className="mt-3 max-w-[540px] text-[17px] leading-relaxed" style={{ color: 'var(--mut)' }}>
          Mombasa parents shouldn&apos;t have to cross their fingers every morning between home and the school gate.
        </p>
      </div>

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        {CARDS.map(({ kicker, worry, answer, accent, icon }) => (
          <article
            key={kicker}
            className="group relative flex flex-col rounded-[26px] p-7 transition-all duration-300 hover:-translate-y-1"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: accent === 'yel' ? 'var(--tint-yel)' : 'var(--tint-teal)',
                  color: accent === 'yel' ? 'var(--ink)' : 'var(--teal)',
                }}
              >
                {icon}
              </div>
              <span className="k">{kicker}</span>
            </div>

            <div
              className="mt-6 rounded-2xl px-3.5 py-2.5 text-sm"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--line)',
                color: 'var(--mut)',
              }}
            >
              <s className="decoration-[1.5px]">{worry}</s>
            </div>

            <div className="mt-5 flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                style={{ background: 'var(--yel)', color: '#0B2A3C' }}
              >
                ✓
              </span>
              <p className="m-0 text-[16px] leading-relaxed font-medium" style={{ color: 'var(--ink)' }}>
                <span className="font-semibold" style={{ color: 'var(--teal)' }}>
                  SchoolRide:{' '}
                </span>
                {answer}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
