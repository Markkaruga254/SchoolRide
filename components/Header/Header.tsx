'use client'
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

  return (
    <div
      id="top"
      style={{
        position: 'fixed',
        inset: '0 0 auto',
        zIndex: 50,
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      {/* ── Progress bar ── */}
      <div style={{ position: 'relative', height: 5, background: 'var(--line)' }}>
        <i
          aria-hidden="true"
          style={{
            display: 'block',
            height: 5,
            width: 'calc(var(--pg) * 100%)',
            background: 'var(--teal)',
          }}
        />
        <svg
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -12,
            left: 'calc(var(--pg) * (100% - 34px))',
            width: 34,
            height: 20,
          }}
          viewBox="0 0 34 20"
        >
          <rect x="1" y="2" width="30" height="13" rx="4" fill="#FFC93C" stroke="#0B2A3C" strokeWidth="1.5" />
          <circle cx="9" cy="17" r="3" fill="#0B2A3C" />
          <circle cx="24" cy="17" r="3" fill="#0B2A3C" />
        </svg>
      </div>

      {/* ── Pill nav ── */}
      <nav
        aria-label="Main navigation"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          maxWidth: 980,
          margin: '12px auto',
          background: 'var(--card)',
          borderRadius: 999,
          padding: '7px 7px 7px 20px',
          boxShadow: '0 4px 24px #0b2a3c1f',
          boxSizing: 'border-box',
          width: 'calc(100% - 24px)',
        }}
      >
        <a
          href="#hero"
          aria-label="SchoolRide – go to top"
          style={{
            font: '600 21px var(--font-fraunces, serif)',
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            color: 'var(--ink)',
            textDecoration: 'none',
            marginRight: 'auto',
          }}
        >
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
            <path d="M13 2l10 4v7c0 6-4 10-10 11C7 23 3 19 3 13V6z" fill="#FFC93C" stroke="#0B2A3C" strokeWidth="2" />
          </svg>
          SchoolRide
        </a>

        <div className="nav-links" style={{ display: 'flex', gap: 4 }}>
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              style={{
                padding: '9px 14px',
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 500,
                color: 'var(--ink)',
                textDecoration: 'none',
                background: active === href.slice(1) ? 'var(--yel)' : 'transparent',
              }}
            >
              {label}
            </a>
          ))}
        </div>

        <a href="#join" className="btn">Join the waitlist</a>
      </nav>

      <style>{`@media (max-width: 860px) { .nav-links { display: none !important; } }`}</style>
    </div>
  )
}
