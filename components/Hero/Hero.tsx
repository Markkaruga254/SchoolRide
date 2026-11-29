'use client'
import { useRef, type FormEvent } from 'react'

export default function Hero() {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const full = document.getElementById('wa') as HTMLInputElement | null
    if (full && inputRef.current) full.value = inputRef.current.value
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        overflow: 'hidden',
        background: 'linear-gradient(var(--s1), var(--s2) 55%, var(--s3))',
        textAlign: 'center',
        padding: '150px 24px 0',
        boxSizing: 'border-box',
      }}
    >
      <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center', background: 'var(--card)', borderRadius: 999, padding: '7px 15px', fontSize: 13, fontWeight: 500 }}>
        <b aria-hidden="true" style={{ width: 8, height: 8, borderRadius: '50%', background: '#1C9A6E', display: 'inline-block', animation: 'pulse 1.6s infinite' }} />
        Now opening the Mombasa waitlist
      </span>

      <h1 style={{ fontSize: 'clamp(40px, 7vw, 78px)', maxWidth: 860, margin: '22px auto 18px' }}>
        School runs shouldn&apos;t be a daily <em>struggle</em>.
      </h1>

      <p style={{ fontSize: 19, maxWidth: 560, margin: '0 auto 28px', color: 'var(--mut)' }}>
        Verified drivers, live trip updates and simple booking for Mombasa families.
      </p>

      <form
        id="hf"
        onSubmit={handleSubmit}
        style={{ display: 'flex', background: 'var(--card)', borderRadius: 999, padding: 7, maxWidth: 540, margin: 'auto', gap: 6, boxShadow: '0 8px 30px #0b2a3c1f' }}
      >
        <input
          ref={inputRef}
          id="hw"
          aria-label="WhatsApp number"
          inputMode="tel"
          placeholder="Your WhatsApp number"
          style={{ flex: 1, minWidth: 0, border: 0, outline: 0, background: 'transparent', color: 'var(--ink)', padding: '0 18px', font: '16px var(--font-inter, sans-serif)', minHeight: 48 }}
        />
        <button className="btn" type="submit">Join the waitlist</button>
      </form>

      <p style={{ fontSize: 14, margin: '16px 0 0' }}>
        Founding families get priority routes.{' '}
        <a href="#who" style={{ color: 'var(--ink)' }}>I&apos;m a driver &rarr;</a>
      </p>

      {/* Mombasa SVG scene */}
      <svg
        aria-hidden="true"
        style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: '36vh', minHeight: 230 }}
        viewBox="0 0 1440 300"
        preserveAspectRatio="xMidYMax slice"
      >
        <g style={{ transform: 'translateY(calc(var(--hp) * -70px))' }}>
          <circle cx="720" cy="150" r="84" fill="#FFC93C" />
        </g>
        <rect y="170" width="1440" height="130" fill="#0F5C6E" />
        <g style={{ transform: 'translateY(calc(var(--hp) * 18px))' }}>
          <path d="M0 300V190Q260 110 520 200T940 205V300Z" fill="#1C7A6E" />
          <path d="M940 300Q1160 140 1440 190V300Z" fill="#14604F" />
        </g>
        <rect y="262" width="1440" height="38" fill="#0B2A3C" />
        <path d="M0 281H1440" stroke="#FFF8F0" strokeWidth="3" strokeDasharray="26 22" />
        <g style={{ transform: 'translateX(calc(var(--hp) * 900px))' }}>
          <rect x="90" y="222" width="150" height="44" rx="10" fill="#FFC93C" stroke="#0B2A3C" strokeWidth="3" />
          <rect x="104" y="232" width="26" height="16" rx="3" fill="#fff" />
          <rect x="138" y="232" width="26" height="16" rx="3" fill="#fff" />
          <rect x="172" y="232" width="26" height="16" rx="3" fill="#fff" />
          <circle cx="124" cy="268" r="11" fill="#0B2A3C" stroke="#fff" strokeWidth="3" />
          <circle cx="208" cy="268" r="11" fill="#0B2A3C" stroke="#fff" strokeWidth="3" />
        </g>
      </svg>

      <style>{`@keyframes pulse { 50% { opacity: .3; } }`}</style>
    </section>
  )
}
