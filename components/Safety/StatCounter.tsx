'use client'
import { useCountUp } from '@/hooks/useCountUp'

export default function StatCounter({ target, suffix = '', label }: { target: number; suffix?: string; label: string }) {
  const ref = useCountUp<HTMLElement>({ target, suffix })
  return (
    <div style={{ border: '1px solid #3B5A6E', borderRadius: 20, padding: 24 }}>
      <b ref={ref} style={{ font: '600 56px var(--font-fraunces,serif)', color: 'var(--yel)', display: 'block', lineHeight: 1 }}>0</b>
      {label}
    </div>
  )
}
