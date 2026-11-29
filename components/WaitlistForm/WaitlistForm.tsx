'use client'
import { useState, type FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

const inputStyle = { border: '2px solid var(--line)', borderRadius: 14, padding: '0 16px', minHeight: 50, font: '16px var(--font-inter,sans-serif)', background: 'var(--card)', color: 'var(--ink)', outline: 'none', width: '100%', transition: 'border-color .2s', boxSizing: 'border-box' as const }
const labelStyle = { fontSize: 14, fontWeight: 600 as const, display: 'grid' as const, gap: 6 }

export default function WaitlistForm() {
  const [status,  setStatus]  = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('website')) { setStatus('success'); return } // honeypot
    try {
      const res  = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ whatsapp: data.get('whatsapp'), estate: data.get('estate'), school: data.get('school'), role: data.get('role'), consent: data.get('consent') === 'on', website: data.get('website') }) })
      const json = await res.json()
      if (res.ok) { setStatus('success'); form.reset() }
      else        { setStatus('error');   setMessage(json.error ?? 'Something went wrong.') }
    } catch {
      setStatus('error')
      setMessage('Network error. Check your connection and try again.')
    }
  }

  return (
    <section id="join" className="w pad" style={{ textAlign: 'center' }}>
      <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center', background: 'var(--card)', borderRadius: 999, padding: '7px 15px', fontSize: 13, fontWeight: 500 }}>Karibu, Mombasa families</span>
      <h2 style={{ marginTop: 18 }}>Be a founding <em>Mombasa</em> family.</h2>
      <p style={{ color: 'var(--mut)' }}>Tell us where you are and we&apos;ll open routes near you first.</p>

      {status === 'success' ? (
        <p id="ok" role="status" style={{ fontWeight: 600, marginTop: 24, fontSize: 18, color: 'var(--teal)' }}>
          Asante! You&apos;re on the list. We&apos;ll be in touch when routes open near you.
        </p>
      ) : (
        <form id="jf" onSubmit={handleSubmit} style={{ display: 'grid', gap: 14, maxWidth: 520, margin: '32px auto 0', textAlign: 'left' }} noValidate>
          {/* Honeypot */}
          <label style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
            Website <input name="website" tabIndex={-1} autoComplete="off" />
          </label>

          <label style={labelStyle}>
            WhatsApp number
            <input id="wa" name="whatsapp" inputMode="tel" required placeholder="07XX XXX XXX" autoComplete="tel" style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--yel)')}
              onBlur={(e)  => (e.currentTarget.style.borderColor = 'var(--line)')} />
          </label>

          <label style={labelStyle}>
            Estate
            <input name="estate" placeholder="e.g. Nyali" style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--yel)')}
              onBlur={(e)  => (e.currentTarget.style.borderColor = 'var(--line)')} />
          </label>

          <label style={labelStyle}>
            School
            <input name="school" placeholder="Your child's school" style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--yel)')}
              onBlur={(e)  => (e.currentTarget.style.borderColor = 'var(--line)')} />
          </label>

          <label style={labelStyle}>
            I am a
            <select name="role" defaultValue="parent" style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="parent">Parent / guardian</option>
              <option value="driver">Driver</option>
              <option value="school">School / institution</option>
            </select>
          </label>

          <label style={{ fontSize: 13, display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer' }}>
            <input name="consent" type="checkbox" required style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0 }} />
            I agree to SchoolRide storing my details to manage the waitlist. We collect only what&apos;s needed and will never sell your data. See our{' '}
            <a href="/privacy" style={{ color: 'var(--teal)' }}>privacy notice</a>.
          </label>

          {status === 'error' && <p role="alert" style={{ color: '#c0392b', margin: 0, fontSize: 14 }}>{message}</p>}

          <button className="btn y" type="submit" disabled={status === 'loading'} style={{ justifyContent: 'center' }}>
            {status === 'loading' ? 'Sending…' : 'Join the waitlist'}
          </button>
        </form>
      )}
    </section>
  )
}
