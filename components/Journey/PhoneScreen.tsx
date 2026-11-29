'use client'

import { JOURNEY_STEPS, type JourneyStep } from '@/lib/journey'

function StepBody({ step }: { step: JourneyStep }) {
  switch (step.kind) {
    case 'profile':
      return (
        <>
          <div
            className="phone-hero rounded-[18px] p-3.5 sm:p-4"
            style={{
              background: 'var(--teal)',
              color: 'var(--on)',
              boxShadow: '0 8px 20px rgba(15, 92, 110, 0.2)',
            }}
          >
            <small className="block text-[10px] font-semibold tracking-[0.08em] uppercase opacity-85">
              {step.phoneLabel}
            </small>
            <h3
              className="mt-1 mb-0 text-[21px] leading-tight text-inherit sm:text-[24px]"
              style={{ fontFamily: 'var(--font-fraunces, Georgia, serif)' }}
            >
              {step.phoneTitle}
            </h3>
            <span
              className="phone-hero-sub mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
              style={{ background: 'rgba(255, 255, 255, 0.18)' }}
            >
              {step.phoneSubtitle}
            </span>
          </div>

          <div className="flex flex-col gap-1.5 sm:gap-2">
            {step.phoneRows.map((row, i) => (
              <div
                key={row}
                className="phone-row flex items-center justify-between gap-2 rounded-[13px] px-3 py-2 text-[12px] font-medium sm:px-3.5 sm:py-2.5 sm:text-[13px]"
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--line)',
                  color: 'var(--ink)',
                  animation: `phoneItemIn 260ms cubic-bezier(.2,.8,.2,1) ${40 + i * 55}ms both`,
                }}
              >
                <span className="truncate">{row}</span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: 'var(--yel)' }}
                />
              </div>
            ))}
          </div>
        </>
      )

    case 'driver':
      return (
        <>
          <div
            className="phone-hero rounded-[18px] p-3.5 sm:p-4"
            style={{
              background: 'var(--teal)',
              color: 'var(--on)',
              boxShadow: '0 8px 20px rgba(15, 92, 110, 0.2)',
            }}
          >
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold sm:h-10 sm:w-10 sm:text-sm"
                style={{ background: 'var(--yel)', color: '#0B2A3C' }}
              >
                JM
              </div>
              <div className="min-w-0">
                <small className="block text-[10px] font-semibold tracking-[0.08em] uppercase opacity-85">
                  {step.phoneLabel}
                </small>
                <h3
                  className="mt-0.5 mb-0 text-[20px] leading-tight text-inherit sm:text-[23px]"
                  style={{ fontFamily: 'var(--font-fraunces, Georgia, serif)' }}
                >
                  {step.phoneTitle}
                </h3>
              </div>
            </div>
            <p className="phone-hero-sub mt-2 mb-0 text-[11px] font-medium opacity-90">
              {step.phoneSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            {step.phoneRows.map((row, i) => (
              <div
                key={row}
                className="phone-row flex items-center rounded-[12px] px-2.5 py-2 text-[11px] leading-snug font-medium sm:p-2.5 sm:text-[12px]"
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--line)',
                  color: 'var(--ink)',
                  animation: `phoneItemIn 260ms cubic-bezier(.2,.8,.2,1) ${45 + i * 55}ms both`,
                }}
              >
                {row}
              </div>
            ))}
          </div>
        </>
      )

    case 'pickup':
      return (
        <>
          <div
            className="phone-hero rounded-[18px] p-3.5 sm:p-4"
            style={{
              background: 'var(--teal)',
              color: 'var(--on)',
              boxShadow: '0 8px 20px rgba(15, 92, 110, 0.2)',
            }}
          >
            <small className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.08em] uppercase opacity-95">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-[#FFC93C]"
                style={{ animation: 'heroPulse 1.6s ease-in-out infinite' }}
              />
              {step.phoneLabel}
            </small>
            <h3
              className="mt-1 mb-0 text-[20px] leading-tight text-inherit sm:text-[23px]"
              style={{ fontFamily: 'var(--font-fraunces, Georgia, serif)' }}
            >
              {step.phoneTitle}
            </h3>
            <p className="phone-hero-sub mt-1.5 mb-0 text-[11px] opacity-90">{step.phoneSubtitle}</p>
          </div>

          {/* Live route progress card */}
          <div
            className="phone-route-card rounded-[15px] p-3 sm:p-3.5"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
            }}
          >
            <div className="flex items-center justify-between text-[11px] font-semibold" style={{ color: 'var(--ink)' }}>
              <span>{step.phoneRows[0]}</span>
              <span style={{ color: 'var(--teal)' }}>~7:20 AM</span>
            </div>

            <div className="relative my-2.5 flex items-center sm:my-3" aria-hidden="true">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: 'var(--teal)' }}
              />
              <div
                className="relative mx-1.5 h-1.5 flex-1 overflow-hidden rounded-full"
                style={{ background: 'var(--line)' }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: '64%',
                    background: 'linear-gradient(90deg, var(--teal), var(--yel))',
                    transformOrigin: 'left center',
                    animation: 'phoneRouteGrow 650ms cubic-bezier(.2,.8,.2,1) 80ms both',
                  }}
                />
              </div>
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                style={{ background: 'var(--yel)', color: '#0B2A3C' }}
              >
                &rarr;
              </span>
            </div>

            <p className="m-0 text-[11px] font-medium sm:text-[12px]" style={{ color: 'var(--mut)' }}>
              {step.phoneRows[1]}
            </p>
          </div>
        </>
      )

    case 'arrived':
      return (
        <>
          <div
            className="phone-hero rounded-[18px] p-3.5 sm:p-4"
            style={{
              background: '#136F5A',
              color: '#FFFFFF',
              boxShadow: '0 8px 20px rgba(19, 111, 90, 0.22)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <small className="text-[10px] font-semibold tracking-[0.08em] uppercase opacity-90">
                {step.phoneLabel}
              </small>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold"
                style={{
                  background: 'var(--yel)',
                  color: '#0B2A3C',
                  animation: 'phonePopIn 320ms cubic-bezier(.2,.9,.3,1.2) 80ms both',
                }}
              >
                ✓
              </span>
            </div>
            <h3
              className="mt-1 mb-0 text-[20px] leading-tight text-inherit sm:text-[23px]"
              style={{ fontFamily: 'var(--font-fraunces, Georgia, serif)' }}
            >
              {step.phoneTitle}
            </h3>
            <p className="phone-hero-sub mt-1.5 mb-0 text-[11px] opacity-90">{step.phoneSubtitle}</p>
          </div>

          <div className="flex flex-col gap-1.5 sm:gap-2">
            <div
              className="phone-row rounded-[13px] px-3 py-2 text-[12px] font-semibold sm:px-3.5 sm:py-2.5 sm:text-[13px]"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--line)',
                color: 'var(--teal)',
                animation: 'phoneItemIn 260ms cubic-bezier(.2,.8,.2,1) 60ms both',
              }}
            >
              {step.phoneRows[0]}
            </div>
            <div
              className="phone-row flex items-center justify-between gap-2 rounded-[13px] px-3 py-2 text-[12px] font-medium sm:px-3.5 sm:py-2.5 sm:text-[13px]"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--line)',
                color: 'var(--ink)',
                animation: 'phoneItemIn 260ms cubic-bezier(.2,.8,.2,1) 120ms both',
              }}
            >
              <span>{step.phoneRows[1]}</span>
              <span aria-hidden="true" className="text-[12px] tracking-tighter" style={{ color: '#E09F00' }}>
                ★★★★★
              </span>
            </div>
          </div>
        </>
      )

    case 'pay':
      return (
        <>
          <div
            className="phone-hero rounded-[18px] p-3.5 sm:p-4"
            style={{
              background: 'var(--nv)',
              color: 'var(--nt)',
              border: '1px solid var(--dark-line)',
              boxShadow: '0 8px 20px rgba(11, 42, 60, 0.22)',
            }}
          >
            <small className="block text-[10px] font-semibold tracking-[0.08em] uppercase" style={{ color: 'var(--yel)' }}>
              {step.phoneLabel}
            </small>
            <h3
              className="mt-1 mb-0 text-[21px] leading-tight text-inherit sm:text-[24px]"
              style={{ fontFamily: 'var(--font-fraunces, Georgia, serif)' }}
            >
              {step.phoneTitle}
            </h3>
            <p className="phone-hero-sub mt-1.5 mb-0 text-[11px] opacity-80">{step.phoneSubtitle}</p>
          </div>

          <div className="flex flex-col gap-1.5 sm:gap-2">
            <div
              className="phone-row rounded-[13px] px-3 py-2 text-[12px] font-medium sm:px-3.5 sm:py-2.5 sm:text-[13px]"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--line)',
                color: 'var(--ink)',
                animation: 'phoneItemIn 260ms cubic-bezier(.2,.8,.2,1) 60ms both',
              }}
            >
              {step.phoneRows[0]}
            </div>
            <div
              className="phone-row flex items-center justify-between gap-2 rounded-[13px] px-3 py-2 text-[12px] font-semibold sm:px-3.5 sm:py-2.5 sm:text-[13px]"
              style={{
                background: 'var(--yel)',
                color: '#0B2A3C',
                animation: 'phoneItemIn 260ms cubic-bezier(.2,.8,.2,1) 120ms both',
              }}
            >
              <span>{step.phoneRows[1]}</span>
              <span aria-hidden="true">&rarr;</span>
            </div>
          </div>
        </>
      )
  }
}

export default function PhoneScreen({ stepIndex }: { stepIndex: number }) {
  const step = JOURNEY_STEPS[stepIndex] ?? JOURNEY_STEPS[0]

  return (
    <div
      id="scr"
      className="box-border flex h-full flex-col gap-2.5 overflow-hidden rounded-[34px] px-3.5 pt-6 pb-3.5 sm:px-4 sm:pt-7 sm:pb-4"
      style={{ background: 'var(--bg)' }}
    >
      {/* Static status bar */}
      <div className="flex items-center justify-between px-1 text-[11px] font-semibold tracking-tight">
        <span>6:52</span>
        <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--teal)' }}>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#1C9A6E]"
          />
          SchoolRide
        </span>
      </div>

      {/* Animated per-step screen body */}
      <div
        key={stepIndex}
        className="flex min-h-0 flex-1 flex-col gap-2"
        style={{ animation: 'phoneStepIn 250ms cubic-bezier(.2,.8,.2,1) both' }}
      >
        <StepBody step={step} />
      </div>

      {/* Static progress dots */}
      <div className="mt-auto flex justify-center gap-1.5 pt-1" aria-hidden="true">
        {JOURNEY_STEPS.map((s, j) => (
          <span
            key={s.label}
            className="h-1.5 rounded-full transition-all duration-200 sm:h-2"
            style={{
              width: j === stepIndex ? 20 : 7,
              background: j === stepIndex ? 'var(--teal)' : 'var(--line)',
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes phoneStepIn {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes phoneItemIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes phonePopIn {
          from {
            opacity: 0;
            transform: scale(0.6);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes phoneRouteGrow {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
        @media (max-width: 860px) {
          #scr {
            padding: 18px 10px 8px !important;
            gap: 6px !important;
            border-radius: 24px !important;
          }
          #scr .phone-hero {
            padding: 9px 11px !important;
            border-radius: 13px !important;
          }
          #scr .phone-hero h3 {
            font-size: 16px !important;
          }
          #scr .phone-hero-sub {
            display: none !important;
          }
          #scr .phone-row {
            padding: 6px 9px !important;
            font-size: 11px !important;
            border-radius: 9px !important;
          }
          #scr .phone-route-card {
            padding: 8px 10px !important;
            border-radius: 12px !important;
          }
        }
      `}</style>
    </div>
  )
}
