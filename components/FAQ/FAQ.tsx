const FAQS = [
  { q: 'How are drivers verified?', a: 'Identity and liveness checks with Smile ID, then licence, PSV and insurance documents, police clearance and a vehicle inspection.', open: true },
  { q: 'Where does SchoolRide run?', a: "We're starting with a pilot in Mombasa County. Waitlist families hear first when routes open in their estate." },
  { q: 'How do payments work?', a: 'Parents pay through M-Pesa. Drivers are paid weekly. [Pricing to be confirmed before launch.]' },
  { q: "I'm a driver or a school. How do I join?", a: "Use the same waitlist form and tell us your role. We'll be in touch about onboarding and partnerships." },
]

export default function FAQ() {
  return (
    <section id="faq" className="w pad" style={{ maxWidth: 820 }}>
      <span className="k">{'// 05 Questions'}</span>
      <h2 style={{ margin: '10px 0 18px' }}>Good questions, straight answers.</h2>
      {FAQS.map(({ q, a, open }) => (
        <details key={q} open={open} style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: '18px 22px', marginTop: 12 }}>
          <summary style={{ fontWeight: 600, cursor: 'pointer', minHeight: 28 }}>{q}</summary>
          <p style={{ margin: '10px 0 0', color: 'var(--mut)' }}>{a}</p>
        </details>
      ))}
    </section>
  )
}
