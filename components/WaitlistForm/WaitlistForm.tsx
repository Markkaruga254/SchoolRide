'use client'

import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

const inputClassName =
  'min-h-[50px] w-full rounded-[14px] border border-[var(--line)] bg-[var(--bg)] px-4 text-base text-[var(--ink)] outline-none transition-colors focus:border-[var(--yel)]'

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('website')) {
      setStatus('success')
      return
    }
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          whatsapp: data.get('whatsapp'),
          estate: data.get('estate'),
          school: data.get('school'),
          role: data.get('role'),
          consent: data.get('consent') === 'on',
          website: data.get('website'),
        }),
      })
      const json = await res.json()
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setMessage(json.error ?? 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Check your connection and try again.')
    }
  }

  return (
    <section id="join" className="w pad relative">
      <div
        className="mx-auto max-w-[660px] rounded-[30px] p-7 text-center sm:p-11"
        style={{
          background: 'var(--card)',
          border: '1px solid var(--line)',
          boxShadow: 'var(--card-shadow-hover)',
        }}
      >
        <span className="k-pill">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[#1C9A6E]"
          />
          Karibu, Mombasa families
        </span>

        <h2 className="mt-5">
          Be a founding <em>Mombasa</em> family.
        </h2>
        <p className="mx-auto mt-3 max-w-[440px] text-[16px] leading-relaxed" style={{ color: 'var(--mut)' }}>
          Tell us where you are and we&apos;ll open routes near you first.
        </p>

        {status === 'success' ? (
          <div
            id="ok"
            role="status"
            className="mx-auto mt-8 max-w-[460px] rounded-2xl p-6 text-center"
            style={{
              background: 'var(--tint-teal)',
              border: '1px solid var(--line)',
            }}
          >
            <p className="m-0 text-lg font-semibold" style={{ color: 'var(--teal)' }}>
              Asante! You&apos;re on the list.
            </p>
            <p className="mt-1.5 mb-0 text-sm" style={{ color: 'var(--ink)' }}>
              We&apos;ll be in touch when routes open near you.
            </p>
          </div>
        ) : (
          <form
            id="jf"
            onSubmit={handleSubmit}
            className="mx-auto mt-8 grid max-w-[520px] gap-4 text-left"
            noValidate
          >
            {/* Honeypot */}
            <label
              className="pointer-events-none absolute -left-[9999px] opacity-0"
              aria-hidden="true"
            >
              Website <input name="website" tabIndex={-1} autoComplete="off" />
            </label>

            <label className="grid gap-1.5 text-sm font-semibold">
              WhatsApp number
              <input
                id="wa"
                name="whatsapp"
                inputMode="tel"
                required
                placeholder="07XX XXX XXX"
                autoComplete="tel"
                className={inputClassName}
              />
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-semibold">
                Estate
                <input
                  name="estate"
                  placeholder="e.g. Nyali"
                  className={inputClassName}
                />
              </label>

              <label className="grid gap-1.5 text-sm font-semibold">
                School
                <input
                  name="school"
                  placeholder="Your child's school"
                  className={inputClassName}
                />
              </label>
            </div>

            <label className="grid gap-1.5 text-sm font-semibold">
              I am a
              <select
                name="role"
                defaultValue="parent"
                className={`${inputClassName} cursor-pointer`}
              >
                <option value="parent">Parent / guardian</option>
                <option value="driver">Driver / boda rider</option>
                <option value="school">School / institution</option>
              </select>
            </label>

            <label className="mt-1 flex cursor-pointer items-start gap-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--mut)' }}>
              <input
                name="consent"
                type="checkbox"
                required
                className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[var(--teal)]"
              />
              <span>
                I agree to SchoolRide storing my details to manage the waitlist. We collect only what&apos;s needed and will never sell your data. See our{' '}
                <a
                  href="/privacy"
                  className="font-semibold underline decoration-[var(--teal)] underline-offset-2"
                  style={{ color: 'var(--teal)' }}
                >
                  privacy notice
                </a>
                .
              </span>
            </label>

            {status === 'error' && (
              <p role="alert" className="m-0 text-sm font-medium text-[#c0392b]">
                {message}
              </p>
            )}

            <button
              className="btn y btn-pill-arrow mt-1 w-full justify-between sm:justify-center"
              type="submit"
              disabled={status === 'loading'}
            >
              <span>{status === 'loading' ? 'Sending…' : 'Join the waitlist'}</span>
              <span
                className="btn-arrow-circle"
                style={{ background: '#0B2A3C', color: '#FFC93C' }}
                aria-hidden="true"
              >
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
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
