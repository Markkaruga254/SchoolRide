'use client'

import { useEffect, useRef } from 'react'

const STAGES = [
  'Sign up',
  'Smile ID check',
  'Licence & insurance',
  'Bike or vehicle check',
  'Approved',
]

export default function Pipeline() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('is-visible')
        observer.disconnect()
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div
        ref={ref}
        className="safety-pipeline relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
        aria-label="Driver and rider verification stages"
      >
        {STAGES.map((stage, index) => (
          <div
            key={stage}
            className="safety-stage relative z-[1] flex items-center gap-4 text-left sm:flex-1 sm:flex-col sm:gap-0 sm:text-center"
          >
            <span
              aria-hidden="true"
              className="safety-stage-dot flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold sm:mb-4 sm:h-[52px] sm:w-[52px]"
            >
              {index === STAGES.length - 1 ? '✓' : String(index + 1).padStart(2, '0')}
            </span>
            <span className="safety-stage-label text-sm font-medium leading-snug text-white/75 sm:max-w-[150px] sm:text-[13px]">
              {stage}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        .safety-pipeline::before,
        .safety-pipeline::after {
          content: "";
          position: absolute;
          z-index: 0;
          border-radius: 999px;
        }

        .safety-pipeline::before {
          background: rgba(255,255,255,.15);
        }
        .safety-pipeline::after {
          background: var(--yel);
          box-shadow: 0 0 14px rgba(255,201,60,.35);
          transition: width 2.4s cubic-bezier(.2,.7,.2,1), height 2.4s cubic-bezier(.2,.7,.2,1);
        }

        @media (min-width: 640px) {
          .safety-pipeline::before,
          .safety-pipeline::after {
            top: 25px;
            left: 8%;
            height: 2px;
          }
          .safety-pipeline::before { right: 8%; }
          .safety-pipeline::after { width: 0; }
          .safety-pipeline.is-visible::after { width: 84%; }
        }

        @media (max-width: 639px) {
          .safety-pipeline::before,
          .safety-pipeline::after {
            top: 24px;
            left: 23px;
            width: 2px;
          }
          .safety-pipeline::before { bottom: 24px; }
          .safety-pipeline::after { height: 0; }
          .safety-pipeline.is-visible::after { height: calc(100% - 48px); }
        }

        .safety-stage-dot {
          color: rgba(255,255,255,.88);
          background: #16384c;
          border: 1px solid rgba(255,255,255,.24);
          box-shadow: 0 0 0 5px rgba(11,42,60,.35);
          transition: color .35s ease, background .35s ease, border-color .35s ease, box-shadow .35s ease, transform .35s ease;
        }
        .safety-stage-label {
          transition: color .35s ease, opacity .35s ease;
        }
        .safety-pipeline.is-visible .safety-stage:nth-child(1) .safety-stage-dot { transition-delay: 0ms; }
        .safety-pipeline.is-visible .safety-stage:nth-child(2) .safety-stage-dot { transition-delay: 450ms; }
        .safety-pipeline.is-visible .safety-stage:nth-child(3) .safety-stage-dot { transition-delay: 900ms; }
        .safety-pipeline.is-visible .safety-stage:nth-child(4) .safety-stage-dot { transition-delay: 1350ms; }
        .safety-pipeline.is-visible .safety-stage:nth-child(5) .safety-stage-dot { transition-delay: 1800ms; }

        .safety-pipeline.is-visible .safety-stage-dot {
          color: #0B2A3C;
          background: var(--yel);
          border-color: var(--yel);
          box-shadow: 0 0 0 6px rgba(255,201,60,.13), 0 0 22px rgba(255,201,60,.12);
          transform: translateY(-2px);
        }
        .safety-pipeline.is-visible .safety-stage-label {
          color: #fff;
        }

        @media (prefers-reduced-motion: reduce) {
          .safety-pipeline::after { display: none; }
          .safety-stage-dot, .safety-stage-label {
            transition: none !important;
          }
          .safety-stage-dot {
            color: #0B2A3C !important;
            background: var(--yel) !important;
            border-color: var(--yel) !important;
            transform: none !important;
          }
          .safety-stage-label { color: #fff !important; }
        }
      `}</style>
    </>
  )
}
