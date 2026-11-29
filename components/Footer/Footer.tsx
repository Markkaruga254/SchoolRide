'use client'

import { useLanguage } from '@/components/LanguageProvider'

export default function Footer() {
  const { t } = useLanguage()
  const f = t.footer

  return (
    <footer
      className="mt-8 border-t py-10 text-sm"
      style={{ borderColor: 'var(--line)', color: 'var(--mut)' }}
    >
      <div className="w flex flex-col items-center justify-between gap-5 sm:flex-row">
        <a
          href="#hero"
          className="flex items-center gap-2 text-base font-semibold no-underline"
          style={{ fontFamily: 'var(--font-fraunces, Georgia, serif)', color: 'var(--ink)' }}
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={{ background: 'var(--yel)', border: '1.5px solid #0B2A3C' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2.5L20 5.75V11.5C20 16.5 16.6 20.5 12 21.75C7.4 20.5 4 16.5 4 11.5V5.75L12 2.5Z" fill="#0B2A3C" />
              <path d="M9 12.2L11 14.2L15.2 10" stroke="#FFC93C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>SchoolRide</span>
        </a>

        <nav aria-label={f.navAria} className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a href="#journey" className="min-h-[44px] inline-flex items-center no-underline hover:underline">{t.header.nav[0].label}</a>
          <a href="#safety" className="min-h-[44px] inline-flex items-center no-underline hover:underline">{t.header.nav[1].label}</a>
          <a href="#who" className="min-h-[44px] inline-flex items-center no-underline hover:underline">{t.header.nav[2].label}</a>
          <a href="#faq" className="min-h-[44px] inline-flex items-center no-underline hover:underline">{t.header.nav[3].label}</a>
          <a href="#join" className="min-h-[44px] inline-flex items-center no-underline hover:underline">{f.joinLabel}</a>
          <a href="/privacy" className="min-h-[44px] inline-flex items-center no-underline hover:underline">{f.privacyLink}</a>
        </nav>
      </div>

      <p className="w mt-4 mb-0 max-w-[760px] text-center text-[13px] leading-relaxed sm:text-left">{f.tagline}</p>
      <p className="w mt-3 mb-0 text-center text-[13px] opacity-85 sm:text-left">{f.disclaimer}</p>
    </footer>
  )
}
