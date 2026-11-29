import StatCounter from './StatCounter'
import Pipeline from './Pipeline'

export default function Safety() {
  return (
    <section id="safety" className="nvb pad relative overflow-hidden">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-24 right-[-10%] h-[380px] w-[380px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(92, 194, 211, 0.14), transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 left-[-8%] h-[340px] w-[340px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255, 201, 60, 0.1), transparent 70%)' }}
        />
      </div>

      <div className="w relative z-10">
        <div className="max-w-[740px]">
          <span className="k-pill">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: 'var(--yel)' }}
            />
            03 &middot; Safety first
          </span>
          <h2 className="mt-4">
            Every driver and rider verified, before the first ride.
          </h2>
          <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed opacity-80">
            No shortcuts. Every driver and boda rider completes the full verification pipeline before accepting a single school trip.
          </p>
        </div>

        <div className="mt-10 mb-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <StatCounter target={4} label="checks every driver or rider must pass" />
          <StatCounter target={100} suffix="%" label="verified before carrying a child" />
          <StatCounter target={1} label="weekly payment, simple and clear" />
        </div>

        <div
          className="rounded-[26px] p-6 sm:p-8"
          style={{
            background: 'var(--dark-card)',
            border: '1px solid var(--dark-line)',
          }}
        >
          <Pipeline />
        </div>
      </div>
    </section>
  )
}
