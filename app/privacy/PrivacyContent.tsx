'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'

export default function PrivacyContent() {
  const { t } = useLanguage()
  const p = t.privacy

  return (
    <main className="w pad min-h-screen">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-semibold underline underline-offset-4">
          ← {p.backHome}
        </Link>

        <p className="k-pill mt-8">{p.overline}</p>

        <h1 className="mt-4">{p.title}</h1>

        <p className="mt-3 text-sm" style={{ color: 'var(--mut)' }}>{p.lastUpdated}</p>

        <div className="mt-8 space-y-7 leading-relaxed" style={{ color: 'var(--mut)' }}>
          {p.sections.map((section, i) => (
            <section key={i}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
