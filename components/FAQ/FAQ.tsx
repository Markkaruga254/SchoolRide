'use client'

import { useLanguage } from '@/components/LanguageProvider'

export default function FAQ() {
  const { t } = useLanguage()
  const f = t.faq

  return (
    <section id="faq" className="w pad max-w-[840px]">
      <span className="k-pill">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: 'var(--teal)' }}
        />
        {f.kicker}
      </span>
      <h2 className="mt-4">{f.heading}</h2>
      <p className="mt-3 mb-6 max-w-[560px] text-[16px] leading-relaxed" style={{ color: 'var(--mut)' }}>
        {f.subtitle}
      </p>

      <div className="flex flex-col gap-3">
        {f.items.map(({ q, a, open }) => (
          <details
            key={q}
            open={open}
            className="faq-item rounded-[20px] px-6 py-4 transition-shadow"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold select-none">
              <span>{q}</span>
              <span
                aria-hidden="true"
                className="faq-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg leading-none transition-transform duration-200"
                style={{ background: 'var(--bg)', border: '1px solid var(--line)', color: 'var(--teal)' }}
              >
                +
              </span>
            </summary>
            <p className="mt-2 mb-1 pr-10 text-[15px] leading-relaxed" style={{ color: 'var(--mut)' }}>
              {a}
            </p>
          </details>
        ))}
      </div>

      <div
        className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[22px] p-6 text-center sm:flex-row sm:text-left"
        style={{ background: 'var(--tint-teal)', border: '1px solid var(--line)' }}
      >
        <p className="m-0 font-semibold" style={{ color: 'var(--ink)' }}>{f.ctaPrompt}</p>
        <a href="#join" className="btn btn-pill-arrow text-sm">
          <span>{f.ctaLabel}</span>
          <span className="btn-arrow-circle" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  )
}
