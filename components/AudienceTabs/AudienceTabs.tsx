'use client'
import { useState } from 'react'
import { I18N, type Lang } from '@/lib/i18n'

export default function AudienceTabs() {
  const [tab,  setTab]  = useState(0)
  const [lang, setLang] = useState<Lang>('en')
  const data  = I18N[lang]
  const panel = data.panels[tab]

  return (
    <section id="who" className="w pad" style={{ textAlign: 'center' }}>
      <span className="k">{'// 04 Built for everyone on the school run'}</span>
      <h2 style={{ margin: '10px 0 28px' }}>One platform, three journeys.</h2>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
        <div id="tb" role="tablist" aria-label="Audience" style={{ display: 'inline-flex', gap: 6, background: 'var(--card)', borderRadius: 999, padding: 6, border: '1px solid var(--line)' }}>
          {data.tabs.map((name, i) => (
            <button key={name} role="tab" aria-selected={i === tab} id={`tab-${i}`} aria-controls={`panel-${i}`} type="button" onClick={() => setTab(i)}
              style={{ border: 0, background: i === tab ? 'var(--nv)' : 'none', color: i === tab ? 'var(--nt)' : 'var(--ink)', borderRadius: 999, padding: '0 22px', minHeight: 44, font: '600 14px var(--font-inter,sans-serif)', cursor: 'pointer', transition: 'background .2s, color .2s' }}>
              {name}
            </button>
          ))}
        </div>
        <button id="lg" type="button" className="btn y" aria-label="Toggle language between English and Swahili" style={{ marginLeft: 12, minHeight: 44 }} onClick={() => setLang((l) => (l === 'en' ? 'sw' : 'en'))}>
          EN / SW
        </button>
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} style={{ marginTop: 28, background: 'var(--card)', border: '2px solid var(--line)', borderRadius: 28, padding: 36, textAlign: 'left' }}>
        <h3 style={{ fontSize: 30 }}>{panel.heading}</h3>
        <ul style={{ margin: '18px 0 0', padding: 0 }}>
          {panel.items.map((item) => (
            <li key={item} style={{ margin: '0 0 14px', fontSize: 18, listStyle: 'none', paddingLeft: 30, position: 'relative' }}>
              <span aria-hidden="true" style={{ position: 'absolute', left: 0, color: 'var(--teal)', fontWeight: 700 }}>✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
