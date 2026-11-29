'use client'

import Image from 'next/image'
import { useRef, type FormEvent } from 'react'
import { useLanguage } from '@/components/LanguageProvider'

const HERO_IMAGE = '/images/hero-schoolride-mombasa.webp'

function scrollToJoin() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById('join')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export default function Hero() {
  const inputRef = useRef<HTMLInputElement>(null)
  const { t, setDraftWhatsapp } = useLanguage()
  const h = t.hero

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const value = inputRef.current?.value ?? ''
    if (value.trim()) setDraftWhatsapp(value.trim())
    scrollToJoin()
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pt-28 pb-6 text-center sm:px-6 sm:pt-32"
      style={{ background: 'var(--s1)' }}
    >
      {/* Full-bleed original Mombasa school-transport photo with subtle scroll parallax */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="relative h-full w-full will-change-transform"
          style={{ transform: 'scale(calc(1.03 + var(--hp) * 0.05)) translateY(calc(var(--hp) * 26px))' }}
        >
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_58%]"
          />
        </div>

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, var(--hero-scrim-top) 0%, var(--hero-scrim-mid) 36%, var(--hero-scrim-fade) 62%, var(--hero-scrim-bottom) 100%)',
          }}
        />

        <div
          className="absolute inset-x-0 top-12 mx-auto h-[380px] max-w-[820px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--hero-scrim-mid) 0%, transparent 72%)' }}
        />

        <svg className="h-full w-full opacity-[0.04] mix-blend-overlay">
          <filter id="hero-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-grain)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[920px] flex-col items-center">
        <span
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium backdrop-blur-md"
          style={{
            background: 'var(--glass-bg-strong)',
            border: '1px solid var(--glass-border)',
            boxShadow: '0 4px 18px rgba(11, 42, 60, 0.1)',
            color: 'var(--ink)',
          }}
        >
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#1C9A6E]"
            style={{ animation: 'heroPulse 1.8s ease-in-out infinite' }}
          />
          {h.badge}
        </span>

        <h1 className="mt-5 max-w-[820px] text-[clamp(38px,6.4vw,74px)]" style={{ color: 'var(--ink)' }}>
          {h.titleBefore}
          <em>{h.titleEmphasis}</em>
        </h1>

        <p
          className="mx-auto mt-4 max-w-[580px] text-[17px] leading-relaxed font-medium sm:text-[19px]"
          style={{ color: 'var(--ink)', opacity: 0.86 }}
        >
          {h.subtitle}
        </p>

        <form
          id="hf"
          onSubmit={handleSubmit}
          className="mx-auto mt-6 flex w-full max-w-[540px] flex-col gap-2 rounded-[28px] p-2 backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
          style={{ background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)', boxShadow: 'var(--glass-shadow)' }}
        >
          <label className="sr-only" htmlFor="hw">{h.phoneLabel}</label>
          <input
            ref={inputRef}
            id="hw"
            name="whatsapp"
            inputMode="tel"
            autoComplete="tel"
            placeholder={h.phonePlaceholder}
            className="min-h-[46px] min-w-0 flex-1 rounded-full border-0 bg-transparent px-4 text-base outline-none"
            style={{ color: 'var(--ink)' }}
          />
          <button className="btn btn-pill-arrow justify-between sm:justify-center" type="submit">
            <span>{h.cta}</span>
            <span className="btn-arrow-circle" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </form>

        <p
          className="mt-3.5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full px-4 py-1 text-sm backdrop-blur-sm"
          style={{ background: 'var(--glass-bg)', color: 'var(--ink)' }}
        >
          <span>{h.offer}</span>
          <a
            href="#who"
            className="font-semibold underline decoration-[var(--teal)] decoration-2 underline-offset-4 transition-opacity hover:opacity-80"
          >
            {h.driverLink} &rarr;
          </a>
        </p>
      </div>

      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[1160px] items-end justify-between gap-4 pt-20 sm:pt-28">
        <div
          className="hidden max-w-[276px] rounded-2xl p-4 text-left backdrop-blur-md lg:block"
          style={{ background: 'var(--hero-card-bg)', border: '1px solid var(--hero-card-border)', color: 'var(--hero-card-ink)' }}
        >
          <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFC93C] text-[#0B2A3C]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3L19 6V11.5C19 16 16 19.6 12 21C8 19.6 5 16 5 11.5V6L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M9.5 12L11.2 13.7L14.8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p className="m-0 text-sm font-semibold">{h.trustCards[0].title}</p>
          <p className="mt-1 mb-0 text-xs leading-relaxed opacity-90">{h.trustCards[0].body}</p>
        </div>

        <a
          href="#problem"
          aria-label={h.scrollAria}
          className="mx-auto inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-xs font-semibold tracking-[0.14em] uppercase no-underline backdrop-blur-md transition-transform hover:-translate-y-0.5"
          style={{ background: 'var(--hero-card-bg)', border: '1px solid var(--hero-card-border)', color: 'var(--hero-card-ink)' }}
        >
          <span>{h.scrollLabel}</span>
          <span aria-hidden="true">↓</span>
        </a>

        <div
          className="hidden max-w-[276px] rounded-2xl p-4 text-left backdrop-blur-md lg:block"
          style={{ background: 'var(--hero-card-bg)', border: '1px solid var(--hero-card-border)', color: 'var(--hero-card-ink)' }}
        >
          <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F5C6E] text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <p className="m-0 text-sm font-semibold">{h.trustCards[1].title}</p>
          <p className="mt-1 mb-0 text-xs leading-relaxed opacity-90">{h.trustCards[1].body}</p>
        </div>
      </div>

      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(0.88); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="heroPulse"] { animation: none !important; }
        }
      `}</style>
    </section>
  )
}
