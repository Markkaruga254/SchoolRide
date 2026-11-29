'use client'
import { useEffect, useRef } from 'react'
import { JOURNEY_STEPS, type JourneyStep } from '@/lib/journey'

export default function PhoneScreen({ stepIndex }: { stepIndex: number }) {
  const screenRef = useRef<HTMLDivElement>(null)
  const prevRef   = useRef<number>(-1)

  useEffect(() => {
    const el = screenRef.current
    if (!el || stepIndex === prevRef.current) return
    prevRef.current = stepIndex

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const s: JourneyStep = JOURNEY_STEPS[stepIndex]

    if (!reduced) { el.style.opacity = '0'; el.style.transform = 'scale(.97)' }

    const timer = setTimeout(() => {
      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600"><span>6:52</span><span>SchoolRide</span></div>
        <div style="background:var(--teal);color:var(--on);border-radius:20px;padding:18px">
          <small style="font-size:12px;letter-spacing:.06em;text-transform:uppercase;opacity:.85">${s.phoneLabel}</small>
          <h3 style="color:inherit;font-size:27px;margin:6px 0 2px;font-family:var(--font-fraunces,serif)">${s.phoneTitle}</h3>
        </div>
        ${s.phoneRows.map((r) => `<div style="background:var(--card);border-radius:14px;padding:12px 14px;font-size:14px;border:1px solid var(--line)">${r}</div>`).join('')}
        <div style="display:flex;gap:6px;margin-top:auto;justify-content:center">
          ${JOURNEY_STEPS.map((_, j) => `<i aria-hidden="true" style="width:${j === stepIndex ? 22 : 8}px;height:8px;border-radius:${j === stepIndex ? 8 : 50}px;background:${j === stepIndex ? 'var(--teal)' : 'var(--line)'}"></i>`).join('')}
        </div>
      `
      if (!reduced) { el.style.opacity = ''; el.style.transform = '' }
    }, reduced ? 0 : 180)

    return () => clearTimeout(timer)
  }, [stepIndex])

  return (
    <div
      ref={screenRef}
      id="scr"
      style={{ height: '100%', boxSizing: 'border-box', borderRadius: 34, background: 'var(--bg)', padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 12, transition: 'opacity .25s, transform .25s' }}
    />
  )
}
