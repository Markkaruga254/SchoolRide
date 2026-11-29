'use client'

import { useReveal } from '@/hooks/useReveal'
import { useLanguage } from '@/components/LanguageProvider'

const CARD_ICONS = [
  <svg key="shield" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  </svg>,
  <svg key="bell" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  </svg>,
  <svg key="calendar" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M8 3V7M16 3V7M3 10H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>,
]

export default function Problem() {
  const gridRef = useReveal<HTMLDivElement>({ stagger: 90 })
  const { t } = useLanguage()

  return (
    <section id="problem" className="w pad">
      <div className="flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end" style={{ borderColor: 'var(--line)' }}>
        <div className="max-w-[680px]">
          <span className="k-pill">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: 'var(--teal)' }}
            />
            {t.problem.kicker}
          </span>
          <h2 className="mt-4">
            {t.problem.headingBefore}
            <em>{t.problem.headingEmphasis}</em>
            {t.problem.headingAfter}
          </h2>
        </div>
        <p className="m-0 max-w-[380px] text-[16px] leading-relaxed" style={{ color: 'var(--mut)' }}>
          {t.problem.subtitle}
        </p>
      </div>

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        {t.problem.cards.map(({ kicker, worry, answer, accent }, idx) => (
          <article
            key={idx}
            className="editorial-card group relative flex flex-col overflow-hidden rounded-[26px] p-7 transition-all duration-300 hover:-translate-y-1"
          >
            <div
              aria-hidden="true"
              className="mb-5 h-1 w-12 rounded-full"
              style={{ background: accent === 'yel' ? 'var(--yel)' : 'var(--teal)' }}
            />

            <div className="flex items-center justify-between gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: accent === 'yel' ? 'var(--tint-yel)' : 'var(--tint-teal)',
                  color: accent === 'yel' ? 'var(--ink)' : 'var(--teal)',
                }}
              >
                {CARD_ICONS[idx]}
              </div>
              <span className="k text-right">{kicker}</span>
            </div>

            <div
              className="mt-6 rounded-2xl px-3.5 py-3 text-sm"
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
                  {t.problem.answerPrefix}{' '}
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
