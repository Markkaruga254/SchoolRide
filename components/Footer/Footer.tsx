export default function Footer() {
  return (
    <footer
      className="mt-8 border-t py-10 text-sm"
      style={{
        borderColor: 'var(--line)',
        color: 'var(--mut)',
      }}
    >
      <div className="w flex flex-col items-center justify-between gap-5 sm:flex-row">
        <a
          href="#hero"
          className="flex items-center gap-2 text-base font-semibold no-underline"
          style={{
            fontFamily: 'var(--font-fraunces, Georgia, serif)',
            color: 'var(--ink)',
          }}
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={{ background: 'var(--yel)', border: '1.5px solid #0B2A3C' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2.5L20 5.75V11.5C20 16.5 16.6 20.5 12 21.75C7.4 20.5 4 16.5 4 11.5V5.75L12 2.5Z"
                fill="#0B2A3C"
              />
              <path
                d="M9 12.2L11 14.2L15.2 10"
                stroke="#FFC93C"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>SchoolRide</span>
        </a>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a href="#journey" className="min-h-[44px] inline-flex items-center no-underline hover:underline">
            How it works
          </a>
          <a href="#safety" className="min-h-[44px] inline-flex items-center no-underline hover:underline">
            Safety
          </a>
          <a href="#who" className="min-h-[44px] inline-flex items-center no-underline hover:underline">
            Who it&apos;s for
          </a>
          <a href="#faq" className="min-h-[44px] inline-flex items-center no-underline hover:underline">
            FAQ
          </a>
          <a href="#join" className="min-h-[44px] inline-flex items-center no-underline hover:underline">
            Join waitlist
          </a>
        </nav>
      </div>

      <p className="w mt-6 mb-0 text-center text-[13px] opacity-85 sm:text-left">
        Pilot: Mombasa County &middot; SchoolRide is a placeholder name &middot; Illustrative screens, no real data
      </p>
    </footer>
  )
}
