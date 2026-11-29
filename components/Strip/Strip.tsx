const ITEMS = 'Verified drivers ◆ Live pickup updates ◆ Preferred drivers ◆ Flexible scheduling ◆ Pay with M-Pesa ◆ Mombasa County'

export default function Strip() {
  const doubled = `${ITEMS} ◆ ${ITEMS} ◆ `
  return (
    <div
      aria-hidden="true"
      style={{ background: 'var(--nv)', color: 'var(--nt)', overflow: 'hidden', whiteSpace: 'nowrap', padding: '14px 0', fontSize: 14, letterSpacing: '.06em', textTransform: 'uppercase' }}
    >
      <div style={{ display: 'inline-block', animation: 'marquee 30s linear infinite' }}>
        {doubled}
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-50%); } }`}</style>
    </div>
  )
}
