const ITEMS = [
  'Verified drivers & riders',
  'Boda bodas & school vans',
  'Live pickup updates',
  'Preferred drivers',
  'Flexible scheduling',
  'Pay with M-Pesa',
  'Mombasa County',
]

export default function Strip() {
  const repeated = [...ITEMS, ...ITEMS]

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y py-3.5 text-[13px] font-medium tracking-[0.09em] uppercase select-none"
      style={{
        background: 'var(--nv)',
        color: 'var(--nt)',
        borderColor: 'var(--dark-line)',
        maskImage:
          'linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)',
      }}
    >
      <div className="inline-flex w-max items-center whitespace-nowrap [animation:marquee_32s_linear_infinite]">
        {repeated.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center">
            <span className="px-5">{item}</span>
            <span
              className="inline-block h-1.5 w-1.5 rotate-45 rounded-[1px]"
              style={{ background: 'var(--yel)' }}
            />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-50%); } }`}</style>
    </div>
  )
}
