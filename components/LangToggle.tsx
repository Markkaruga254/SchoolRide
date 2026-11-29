'use client'

import { useLanguage } from '@/components/LanguageProvider'
import type { Lang } from '@/lib/i18n'

interface Props {
  ariaLabel?: string
  id?: string
  compact?: boolean
}

const LANGS: Array<{ code: Lang; label: string; name: string }> = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'sw', label: 'SW', name: 'Kiswahili' },
]

export default function LangToggle({
  ariaLabel,
  id,
  compact = false,
}: Props) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      id={id}
      role="group"
      aria-label={ariaLabel ?? t.header.langToggleAria}
      className="inline-flex shrink-0 items-center gap-0.5 rounded-full border p-1"
      style={{
        background: 'var(--card)',
        borderColor: 'var(--line)',
        boxShadow: compact ? 'none' : 'var(--card-shadow)',
      }}
    >
      {LANGS.map(({ code, label, name }) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            aria-label={name}
            aria-pressed={active}
            onClick={() => setLang(code)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border-0 px-2.5 text-xs font-semibold transition-colors sm:px-3"
            style={{
              background: active ? 'var(--yel)' : 'transparent',
              color: active ? '#0B2A3C' : 'var(--mut)',
            }}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
