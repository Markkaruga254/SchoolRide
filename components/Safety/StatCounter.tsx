'use client'

import { useCountUp } from '@/hooks/useCountUp'

export default function StatCounter({
  target,
  suffix = '',
  label,
}: {
  target: number
  suffix?: string
  label: string
}) {
  const ref = useCountUp<HTMLElement>({ target, suffix })

  return (
    <div
      className="rounded-[24px] p-6 backdrop-blur-sm sm:p-7"
      style={{
        background: 'var(--dark-card)',
        border: '1px solid var(--dark-line)',
      }}
    >
      <b
        ref={ref}
        className="block leading-none font-semibold"
        style={{
          fontFamily: 'var(--font-fraunces, Georgia, serif)',
          fontSize: 'clamp(44px, 5vw, 58px)',
          color: 'var(--yel)',
        }}
      >
        0
      </b>
      <p className="mt-2.5 mb-0 text-[15px] leading-snug opacity-90">{label}</p>
    </div>
  )
}
