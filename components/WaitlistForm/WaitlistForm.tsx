'use client'

import { useState, type FormEvent } from 'react'
import { useLanguage } from '@/components/LanguageProvider'
import { validateKenyanPhone } from '@/lib/validation'
import type { WaitlistRole } from '@/lib/i18n'

type Status = 'idle' | 'loading' | 'success' | 'error'

const ROLES: WaitlistRole[] = ['parent', 'driver', 'school']

const inputClassName =
  'min-h-[50px] w-full rounded-[14px] border border-[var(--line)] bg-[var(--bg)] px-4 text-base text-[var(--ink)] outline-none transition-colors focus:border-[var(--yel)]'

export default function WaitlistForm() {
  const { t, draftWhatsapp, setDraftWhatsapp, preferredRole, setPreferredRole } = useLanguage()
  const w = t.waitlist

  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setMessage('')

    // Honeypot: silently accept bots (server also enforces).
    if (new FormData(form).get('website')) {
      setStatus('success')
      return
    }

    const phoneRaw = draftWhatsapp.trim()

    // Localized client-side validation.
    if (!phoneRaw) {
      setStatus('error')
      setMessage(w.errors.requiredPhone)
      return
    }
    if (!validateKenyanPhone(phoneRaw)) {
      setStatus('error')
      setMessage(w.errors.invalidPhone)
      return
    }
    if (!consent) {
      setStatus('error')
      setMessage(w.errors.requiredConsent)
      return
    }

    setStatus('loading')
    const data = new FormData(form)

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          whatsapp: phoneRaw,
          estate: data.get('estate'),
          school: data.get('school'),
          role: preferredRole,
          consent: true,
          website: data.get('website'),
        }),
      })

      if (res.ok) {
        setStatus('success')
        setDraftWhatsapp('')
        setConsent(false)
        form.reset()
      } else {
        setStatus('error')
        if (res.status === 409) setMessage(w.errors.duplicate)
        else if (res.status === 429) setMessage(w.errors.rateLimit)
        else if (res.status === 500) setMessage(w.errors.serverError)
        else setMessage(w.errors.generic)
      }
    } catch {
      setStatus('error')
      setMessage(w.errors.network)
    }
  }

  return (
    <section id="join" className="w pad relative" aria-labelledby="join-heading">
      <div
        className="mx-auto max-w-[660px] rounded-[30px] p-7 text-center sm:p-11"
        style={{ background: 'var(--card)', border: '1px solid var(--line)', boxShadow: 'var(--card-shadow-hover)' }}
      >
        <span className="k-pill">
          <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-[#1C9A6E]" />
          {w.kicker}
        </span>

        <h2 id="join-heading" className="mt-5">
          {w.headingBefore}
          <em>{w.headingEmphasis}</em>
          {w.headingAfter}
        </h2>
        <p className="mx-auto mt-3 max-w-[440px] text-[16px] leading-relaxed" style={{ color: 'var(--mut)' }}>
          {w.subtitle}
        </p>

        {status === 'success' ? (
          <div
            id="ok"
            role="status"
            className="mx-auto mt-8 max-w-[460px] rounded-2xl p-6 text-center"
            style={{ background: 'var(--tint-teal)', border: '1px solid var(--line)' }}
          >
            <p className="m-0 text-lg font-semibold" style={{ color: 'var(--teal)' }}>{w.successTitle}</p>
            <p className="mt-1.5 mb-4 text-sm" style={{ color: 'var(--ink)' }}>{w.successBody}</p>
            <button
              type="button"
              className="btn btn-pill-arrow text-sm"
              onClick={() => setStatus('idle')}
            >
              <span>{w.submitAnother}</span>
            </button>
          </div>
        ) : (
          <form id="jf" onSubmit={handleSubmit} className="mx-auto mt-8 grid max-w-[520px] gap-4 text-left" noValidate>
            {/* Honeypot */}
            <label className="pointer-events-none absolute -left-[9999px] opacity-0" aria-hidden="true">
              Website <input name="website" tabIndex={-1} autoComplete="off" />
            </label>

            <p className="m-0 rounded-xl px-3.5 py-2.5 text-[12px] leading-relaxed" style={{ background: 'var(--tint-teal)', color: 'var(--mut)' }}>
              {w.offerNote}
            </p>

            <label className="grid gap-1.5 text-sm font-semibold" htmlFor="wa">
              {w.phoneLabel}
              <input
                id="wa"
                name="whatsapp"
                inputMode="tel"
                required
                placeholder={w.phonePlaceholder}
                autoComplete="tel"
                value={draftWhatsapp}
                onChange={(e) => setDraftWhatsapp(e.target.value)}
                aria-describedby="wa-hint"
                aria-invalid={message === w.errors.invalidPhone || message === w.errors.requiredPhone ? true : undefined}
                className={inputClassName}
              />
              <span id="wa-hint" className="text-[12px] font-normal" style={{ color: 'var(--mut)' }}>{w.phoneHint}</span>
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold" htmlFor="estate">
                {w.estateLabel}
                <input id="estate" name="estate" placeholder={w.estatePlaceholder} className={inputClassName} />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold" htmlFor="school">
                {w.schoolLabel}
                <input id="school" name="school" placeholder={w.schoolPlaceholder} className={inputClassName} />
              </label>
            </div>

            <label className="grid gap-1.5 text-sm font-semibold" htmlFor="role">
              {w.roleLabel}
              <select
                id="role"
                name="role"
                value={preferredRole}
                onChange={(e) => setPreferredRole(e.target.value as WaitlistRole)}
                className={`${inputClassName} cursor-pointer`}
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>{w.roles[r]}</option>
                ))}
              </select>
            </label>

            <label className="mt-1 flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--mut)' }}>
              <input
                name="consent"
                type="checkbox"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[var(--teal)]"
              />
              <span>
                {w.consentBefore}
                <a
                  href="/privacy"
                  className="font-semibold underline decoration-[var(--teal)] underline-offset-2"
                  style={{ color: 'var(--teal)' }}
                >
                  {w.privacyLinkText}
                </a>
                {w.consentAfter}
              </span>
            </label>

            <p className="m-0 text-[12px] leading-relaxed" style={{ color: 'var(--mut)' }}>{w.minimisationNote}</p>

            {status === 'error' && (
              <p role="alert" className="m-0 text-sm font-medium" style={{ color: 'var(--error)' }}>{message}</p>
            )}

            <button
              className="btn y btn-pill-arrow mt-1 w-full justify-between sm:justify-center"
              type="submit"
              disabled={status === 'loading'}
            >
              <span>{status === 'loading' ? w.submitting : w.submit}</span>
              <span className="btn-arrow-circle" style={{ background: '#0B2A3C', color: '#FFC93C' }} aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
