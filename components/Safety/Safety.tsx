import StatCounter from './StatCounter'
import Pipeline from './Pipeline'

export default function Safety() {
  return (
    <section id="safety" className="safety-section nvb pad relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-28 right-[-8%] h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(92, 194, 211, 0.16), transparent 68%)',
          }}
        />
        <div
          className="absolute -bottom-32 left-[-8%] h-[380px] w-[380px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 201, 60, 0.11), transparent 68%)',
          }}
        />
        <div className="safety-grid absolute inset-0 opacity-[0.16]" />
      </div>

      <div className="w relative z-10">
        <div className="max-w-[760px]">
          <span className="k-pill">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: 'var(--yel)', boxShadow: '0 0 12px var(--yel)' }}
            />
            03 &middot; Safety first
          </span>

          <h2 className="mt-5 max-w-[720px]">
            Every driver and rider verified, <em>before</em> the first ride.
          </h2>

          <p className="mt-4 max-w-[590px] text-base leading-relaxed text-white/75 sm:text-lg">
            No shortcuts. Every driver and boda rider completes the full verification
            pipeline before accepting a single school trip.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:gap-5">
          <StatCounter target={4} label="checks every driver or rider must pass" />
          <StatCounter target={100} suffix="%" label="verified before carrying a child" />
          <StatCounter target={1} label="weekly payment, simple and clear" />
        </div>

        <div className="safety-pipeline-panel mt-8 overflow-hidden rounded-[28px] p-5 sm:mt-10 sm:rounded-[32px] sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="safety-overline">THE VERIFICATION JOURNEY</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                A clear process. No skipped steps.
              </h3>
            </div>
            <p className="max-w-[300px] text-sm leading-relaxed text-white/60">
              Follow each stage from registration through to final approval.
            </p>
          </div>
          <Pipeline />
        </div>
      </div>

      <style>{`
        .safety-grid {
          background-image: linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px);
          background-size: 54px 54px;
          mask-image: linear-gradient(to bottom, black, transparent 82%);
        }
        .safety-pipeline-panel {
          background: linear-gradient(145deg, rgba(255,255,255,.075), rgba(255,255,255,.025));
          border: 1px solid rgba(255,255,255,.13);
          box-shadow: 0 24px 70px rgba(0,0,0,.16), inset 0 1px 0 rgba(255,255,255,.06);
          backdrop-filter: blur(18px);
        }
        .safety-overline {
          color: var(--yel);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .14em;
        }
        @media (prefers-reduced-motion: reduce) {
          .safety-grid { mask-image: none; }
        }
      `}</style>
    </section>
  )
}
