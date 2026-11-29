'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { useLanguage } from '@/components/LanguageProvider'
import type { WaitlistRole } from '@/lib/i18n'

export default function AudienceTabs() {
  const { t, setPreferredRole } = useLanguage()
  const [tab, setTab] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const { tabs, panels } = t.audience
  const panel = panels[tab]

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = tabs.length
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

  function joinAsRole(role: WaitlistRole) {
    setPreferredRole(role)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('join')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section id="who" className="w pad">
      <div className="mx-auto max-w-[760px] text-center">
        <span className="k-pill">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--teal)' }}
          />
          {t.audience.kicker}
        </span>
        <h2 className="mt-4">{t.audience.heading}</h2>
        <p className="mx-auto mt-3 mb-0 max-w-[560px] text-[17px] leading-relaxed" style={{ color: 'var(--mut)' }}>
          {t.audience.subtitle}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <div
          id="tb"
          role="tablist"
          aria-label={t.audience.tablistAria}
          className="inline-flex gap-1.5 rounded-full p-1.5"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--line)',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          {tabs.map((name, i) => {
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
          <div>
            <h3 className="text-[28px] sm:text-[32px]">{panel.heading}</h3>
            <p className="mt-2 mb-0 text-[15px] leading-relaxed" style={{ color: 'var(--mut)' }}>
              {panel.summary}
            </p>
          </div>
          <a
            href="#join"
            className="btn btn-pill-arrow text-sm"
            onClick={(e) => {
              e.preventDefault()
              joinAsRole(panel.role)
            }}
          >
            <span>{panel.ctaLabel}</span>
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
