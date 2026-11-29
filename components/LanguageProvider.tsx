'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { I18N, type Lang, type SiteCopy, type WaitlistRole } from '@/lib/i18n'

const STORAGE_KEY = 'schoolride-lang'
const LANG_EVENT = 'schoolride-lang-change'

interface AppContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: SiteCopy
  draftWhatsapp: string
  setDraftWhatsapp: (value: string) => void
  preferredRole: WaitlistRole
  setPreferredRole: (role: WaitlistRole) => void
}

const AppContext = createContext<AppContextValue | null>(null)

function readSavedLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'sw') return saved
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  return 'en'
}

function subscribeLang(onChange: () => void): () => void {
  window.addEventListener('storage', onChange)
  window.addEventListener(LANG_EVENT, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(LANG_EVENT, onChange)
  }
}

function persistLang(next: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Ignore storage access errors.
  }
  window.dispatchEvent(new Event(LANG_EVENT))
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribeLang, readSavedLang, () => 'en')
  const [draftWhatsapp, setDraftWhatsapp] = useState('')
  const [preferredRole, setPreferredRole] = useState<WaitlistRole>('parent')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    persistLang(next)
  }, [])

  const toggleLang = useCallback(() => {
    persistLang(readSavedLang() === 'en' ? 'sw' : 'en')
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: I18N[lang],
      draftWhatsapp,
      setDraftWhatsapp,
      preferredRole,
      setPreferredRole,
    }),
    [lang, setLang, toggleLang, draftWhatsapp, preferredRole],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useLanguage(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
