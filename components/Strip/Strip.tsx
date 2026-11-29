'use client'

import { useLanguage } from '@/components/LanguageProvider'

export default function Strip() {
  const { t } = useLanguage()
  const items = t.strip.items
  const repeated = [...items, ...items]

  return (
    <div
      aria-hidden="true"
      className="strip-bar relative overflow-hidden border-y py-3.5 text-[13px] font-medium tracking-[0.09em] uppercase select-none"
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
      <div className="strip-track inline-flex w-max items-center whitespace-nowrap [animation:marquee_34s_linear_infinite]">
        {repeated.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={`inline-flex items-center ${i >= items.length ? 'strip-clone' : ''}`}
          >
            <span className="px-5">{item}</span>
            <span
              className="inline-block h-1.5 w-1.5 rotate-45 rounded-[1px]"
              style={{ background: 'var(--yel)' }}
            />
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee { to { transform: translateX(-50%); } }
        .strip-bar:hover .strip-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .strip-bar {
            mask-image: none !important;
            -webkit-mask-image: none !important;
          }
          .strip-track {
            width: 100% !important;
            flex-wrap: wrap;
            justify-content: center;
            gap: 6px 0;
            white-space: normal !important;
          }
          .strip-clone { display: none !important; }
        }
      `}</style>
    </div>
  )
}
