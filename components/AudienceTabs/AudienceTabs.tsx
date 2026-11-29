'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { I18N, type Lang } from '@/lib/i18n'

export default function AudienceTabs() {
  const [tab, setTab] = useState(0)
  const [lang, setLang] = useState<Lang>('en')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const data = I18N[lang]
  const panel = data.panels[tab]

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = data.tabs.length
    let next = -1
    if (e.key === 'ArrowRight') next = (index + 1) % count
    else if (e.key === 'ArrowLeft') next = (index - 1 + count) % count
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = count - 1

    if (next !== -1) {
      e.preventDefault()
      setTab(next)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <section id="who" className="w pad text-center">
      <span className="k-pill">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: 'var(--teal)' }}
        />
        04 &middot; Built for everyone on the school run
      </span>
      <h2 className="mt-4 mb-7">One platform, three journeys.</h2>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <div
          id="tb"
          role="tablist"
          aria-label="Audience"
          className="inline-flex gap-1.5 rounded-full p-1.5"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--line)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          {data.tabs.map((name, i) => {
            const selected = i === tab
            return (
              <button
                key={name}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                id={`tab-${i}`}
                aria-controls={`panel-${i}`}
                type="button"
                onClick={() => setTab(i)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
                className="min-h-[44px] cursor-pointer rounded-full border-0 px-5 text-sm font-semibold transition-all duration-200"
                style={{
                  background: selected ? 'var(--nv)' : 'transparent',
                  color: selected ? 'var(--nt)' : 'var(--ink)',
                }}
              >
                {name}
              </button>
            )
          })}
        </div>

        <button
          id="lg"
          type="button"
          aria-label="Toggle language between English and Swahili"
          onClick={() => setLang((l) => (l === 'en' ? 'sw' : 'en'))}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border p-1.5 text-xs font-semibold transition-colors"
          style={{
            background: 'var(--card)',
            borderColor: 'var(--line)',
            boxShadow: 'var(--card-shadow)',
            color: 'var(--ink)',
          }}
        >
          <span
            className="rounded-full px-3 py-1.5 transition-colors"
            style={{
              background: lang === 'en' ? 'var(--yel)' : 'transparent',
              color: lang === 'en' ? '#0B2A3C' : 'var(--mut)',
            }}
          >
            EN
          </span>
          <span
            className="rounded-full px-3 py-1.5 transition-colors"
            style={{
              background: lang === 'sw' ? 'var(--yel)' : 'transparent',
              color: lang === 'sw' ? '#0B2A3C' : 'var(--mut)',
            }}
          >
            SW
          </span>
        </button>
      </div>

      <div
        id={`panel-${tab}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="mx-auto mt-7 max-w-[880px] rounded-[28px] p-7 text-left sm:p-10"
        style={{
          background: 'var(--card)',
          border: '1px solid var(--line)',
          boxShadow: 'var(--card-shadow-hover)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--line)' }}>
          <h3 className="text-[28px] sm:text-[32px]">{panel.heading}</h3>
          <a href="#join" className="btn btn-pill-arrow text-sm">
            <span>{lang === 'en' ? 'Join the waitlist' : 'Jiunge na orodha'}</span>
            <span className="btn-arrow-circle" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12H19M13 6L19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>

        <ul className="mt-6 mb-0 grid gap-4 p-0">
          {panel.items.map((item) => (
            <li
              key={item}
              className="flex list-none items-start gap-3.5 text-[17px] leading-relaxed"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={{
                  background: 'var(--tint-teal)',
                  color: 'var(--teal)',
                }}
              >
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
