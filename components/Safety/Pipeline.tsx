'use client'
import { useEffect, useRef } from 'react'

const STAGES = ['Sign up', 'Smile ID check', 'Licence, PSV and insurance', 'Vehicle inspection', 'Approved']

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
      <div ref={ref} id="pl" style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', gap: 8 }}>
        {STAGES.map((stage, i) => (
          <div key={stage} style={{ flex: 1, textAlign: 'center', fontSize: 14, position: 'relative', zIndex: 1 }}>
            <span className="stage-dot" style={{ display: 'flex', margin: '0 auto 10px', width: 44, height: 44, borderRadius: '50%', alignItems: 'center', justifyContent: 'center', background: '#16384c', border: '2px solid #3B5A6E', fontWeight: 600, transition: '.4s' }}>
              {i === STAGES.length - 1 ? '✓' : i + 1}
            </span>
            {stage}
          </div>
        ))}
      </div>
      <style>{`
        #pl::before,#pl::after{content:"";position:absolute;top:21px;left:6%;height:3px;border-radius:3px}
        #pl::before{right:6%;background:#3B5A6E}
        #pl::after{width:0;background:var(--yel);transition:width 2.4s ease}
        #pl.go::after{width:88%}
        #pl .on .stage-dot{background:var(--yel)!important;border-color:var(--yel)!important;color:#0B2A3C!important}
      `}</style>
    </>
  )
}
