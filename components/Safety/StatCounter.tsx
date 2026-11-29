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
      role="group"
      aria-label={`${target}${suffix} — ${label}`}
      className="safety-stat-card group relative min-h-[174px] overflow-hidden rounded-[24px] p-6 sm:min-h-[190px] sm:p-7"
    >
      <span
        aria-hidden="true"
        className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-transform duration-300 group-hover:scale-110"
        style={{
          color: 'var(--yel)',
          background: 'rgba(255, 201, 60, 0.12)',
          border: '1px solid rgba(255, 201, 60, 0.2)',
        }}
      >
        ✓
      </span>

      <b
        ref={ref}
        aria-hidden="true"
        className="block pr-10 leading-none font-semibold tracking-tight"
        style={{
          fontFamily: 'var(--font-fraunces, Georgia, serif)',
          fontSize: 'clamp(48px, 5vw, 64px)',
          color: 'var(--yel)',
        }}
      >
        {target}{suffix}
      </b>

      <span
        aria-hidden="true"
        className="mt-5 block h-px w-10 transition-all duration-300 group-hover:w-16"
        style={{ background: 'rgba(255, 201, 60, 0.7)' }}
      />

      <p className="mt-4 max-w-[230px] text-sm leading-relaxed text-white/75 sm:text-[15px]">
        {label}
      </p>

      <style>{`
        .safety-stat-card {
          background: linear-gradient(145deg, rgba(255,255,255,.085), rgba(255,255,255,.025));
          border: 1px solid rgba(255,255,255,.13);
          box-shadow: 0 12px 34px rgba(0,0,0,.12), inset 0 1px 0 rgba(255,255,255,.05);
          transition: transform .3s cubic-bezier(.2,.8,.2,1), border-color .3s ease, box-shadow .3s ease;
        }
        .safety-stat-card:hover {
          transform: translateY(-5px);
          border-color: rgba(255,201,60,.38);
          box-shadow: 0 20px 42px rgba(0,0,0,.2), 0 0 28px rgba(255,201,60,.06);
        }
        @media (prefers-reduced-motion: reduce) {
          .safety-stat-card, .safety-stat-card:hover { transform: none; }
        }
      `}</style>
    </div>
  )
}
