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
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        el.classList.add('go')
        ;[...el.children].forEach((child, i) => {
          setTimeout(() => child.classList.add('on'), reduced ? 0 : i * 500)
        })
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <div
        ref={ref}
        id="pl"
        className="relative flex flex-col gap-5 sm:flex-row sm:justify-between sm:gap-2"
      >
        {STAGES.map((stage, i) => (
          <div
            key={stage}
            className="stage-item relative z-[1] flex items-center gap-3.5 text-left text-sm font-medium sm:flex-1 sm:flex-col sm:items-center sm:gap-0 sm:text-center"
          >
            <span
              className="stage-dot flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-semibold transition-all duration-400 sm:mx-auto sm:mb-3"
              style={{
                background: '#16384c',
                border: '2px solid #3B5A6E',
                color: '#F6EEE2',
              }}
            >
              {i === STAGES.length - 1 ? '✓' : i + 1}
            </span>
            <span className="leading-snug opacity-90">{stage}</span>
          </div>
        ))}
      </div>

      <style>{`
        #pl::before,
        #pl::after {
          content: "";
          position: absolute;
          border-radius: 3px;
        }

        /* Desktop horizontal progress line */
        @media (min-width: 640px) {
          #pl::before,
          #pl::after {
            top: 21px;
            left: 8%;
            height: 3px;
          }
          #pl::before {
            right: 8%;
            background: #3B5A6E;
          }
          #pl::after {
            width: 0;
            background: var(--yel);
            transition: width 2.4s ease;
          }
          #pl.go::after {
            width: 84%;
          }
        }

        /* Mobile vertical progress line */
        @media (max-width: 639px) {
          #pl::before,
          #pl::after {
            left: 21px;
            top: 22px;
            width: 3px;
          }
          #pl::before {
            bottom: 22px;
            background: #3B5A6E;
          }
          #pl::after {
            height: 0;
            background: var(--yel);
            transition: height 2.4s ease;
          }
          #pl.go::after {
            height: calc(100% - 44px);
          }
        }

        #pl .on .stage-dot {
          background: var(--yel) !important;
          border-color: var(--yel) !important;
          color: #0B2A3C !important;
          box-shadow: 0 0 0 6px rgba(255, 201, 60, 0.16);
        }
      `}</style>
    </>
  )
}
