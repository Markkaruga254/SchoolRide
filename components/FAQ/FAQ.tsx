const FAQS = [
  {
    q: 'How are drivers and riders verified?',
    a: 'Identity and liveness checks with Smile ID, then licence and insurance documents (plus PSV where required), police clearance, and a bike or vehicle safety inspection.',
    open: true,
  },
  {
    q: 'Where does SchoolRide run?',
    a: "We're starting with a pilot in Mombasa County. Waitlist families hear first when routes open in their estate.",
  },
  {
    q: 'How do payments work?',
    a: 'Parents pay through M-Pesa. Drivers and riders are paid weekly. [Pricing to be confirmed before launch.]',
  },
  {
    q: "I'm a driver, boda rider, or school. How do I join?",
    a: "Use the same waitlist form and tell us your role. We'll be in touch about onboarding and partnerships.",
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="w pad max-w-[840px]">
      <span className="k-pill">
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: 'var(--teal)' }}
        />
        05 &middot; Questions
      </span>
      <h2 className="mt-4 mb-6">Good questions, straight answers.</h2>

      <div className="flex flex-col gap-3">
        {FAQS.map(({ q, a, open }) => (
          <details
            key={q}
            open={open}
            className="faq-item rounded-[20px] px-6 py-4 transition-shadow"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              boxShadow: 'var(--card-shadow)',
            }}
          >
            <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4 text-[17px] font-semibold select-none">
              <span>{q}</span>
              <span
                aria-hidden="true"
                className="faq-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg leading-none transition-transform duration-200"
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--line)',
                  color: 'var(--teal)',
                }}
              >
                +
              </span>
            </summary>
            <p className="mt-2 mb-1 pr-10 text-[15px] leading-relaxed" style={{ color: 'var(--mut)' }}>
              {a}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
