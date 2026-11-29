'use client'

import { useState } from 'react'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useActiveSectionNav } from '@/hooks/useActiveSectionNav'

const NAV_LINKS = [
  { href: '#journey', label: 'How it works' },
  { href: '#safety', label: 'Safety' },
  { href: '#who', label: "Who it's for" },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  useScrollProgress()
  const active = useActiveSectionNav()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      id="top"
      className="fixed inset-x-0 top-0 z-50"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      {/* ── Scroll progress bar + travelling bus ── */}
      <div
        className="relative h-1"
        style={{ background: 'var(--line)' }}
        aria-hidden="true"
      >
        <div
          className="h-full"
          style={{
            width: 'calc(var(--pg) * 100%)',
            background: 'linear-gradient(90deg, var(--teal), var(--yel))',
          }}
        />
        <svg
          className="pointer-events-none absolute -top-2.5 h-5 w-[34px] drop-shadow-sm"
          style={{ left: 'calc(var(--pg) * (100% - 34px))' }}
          viewBox="0 0 34 20"
        >
          <rect
            x="1"
            y="2"
            width="30"
            height="13"
            rx="4"
            fill="#FFC93C"
            stroke="#0B2A3C"
            strokeWidth="1.5"
          />
          <rect x="5" y="5" width="5" height="4" rx="1" fill="#FFF8F0" />
          <rect x="12" y="5" width="5" height="4" rx="1" fill="#FFF8F0" />
          <rect x="19" y="5" width="6" height="4" rx="1" fill="#FFF8F0" />
          <circle cx="9" cy="17" r="2.8" fill="#0B2A3C" />
          <circle cx="24" cy="17" r="2.8" fill="#0B2A3C" />
        </svg>
      </div>

      {/* ── Floating glassmorphic pill navigation ── */}
      <div className="mx-auto mt-3 w-[calc(100%-24px)] max-w-[980px]">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between gap-3 rounded-full px-2 py-1.5 pl-4 backdrop-blur-md transition-colors"
          style={{
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--glass-shadow)',
          }}
        >
          <a
            href="#hero"
            aria-label="SchoolRide – go to top"
            className="mr-auto flex items-center gap-2.5 rounded-full px-1 py-1 text-[20px] font-semibold no-underline"
            style={{
              fontFamily: 'var(--font-fraunces, Georgia, serif)',
              color: 'var(--ink)',
            }}
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{ background: 'var(--yel)', border: '1.5px solid #0B2A3C' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2.5L20 5.75V11.5C20 16.5 16.6 20.5 12 21.75C7.4 20.5 4 16.5 4 11.5V5.75L12 2.5Z"
                  fill="#0B2A3C"
                />
                <path
                  d="M9 12.2L11 14.2L15.2 10"
                  stroke="#FFC93C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>SchoolRide</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ href, label }) => {
              const isActive = active === href.slice(1)
              return (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium no-underline transition-colors"
                  style={{
                    color: isActive ? '#0B2A3C' : 'var(--ink)',
                    background: isActive ? 'var(--yel)' : 'transparent',
                  }}
                >
                  {label}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-0 bg-transparent md:hidden"
              style={{ color: 'var(--ink)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7H20M4 12H20M4 17H20"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>

            <a
              href="#join"
              className="btn btn-pill-arrow text-sm sm:text-[15px]"
              onClick={() => setMenuOpen(false)}
            >
              <span>Join waitlist</span>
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
        </nav>

        {/* Mobile navigation drawer */}
        {menuOpen && (
          <div
            id="mobile-nav-menu"
            className="mt-2 rounded-3xl p-2 backdrop-blur-md md:hidden"
            style={{
              background: 'var(--glass-bg-strong)',
              border: '1px solid var(--glass-border)',
              boxShadow: 'var(--glass-shadow)',
            }}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map(({ href, label }) => {
                const isActive = active === href.slice(1)
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-medium no-underline transition-colors"
                    style={{
                      color: isActive ? '#0B2A3C' : 'var(--ink)',
                      background: isActive ? 'var(--yel)' : 'transparent',
                    }}
                  >
                    <span>{label}</span>
                    <span aria-hidden="true" className="opacity-60">→</span>
                  </a>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
