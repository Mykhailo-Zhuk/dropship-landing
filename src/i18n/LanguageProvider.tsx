import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext } from './context'
import { LANGUAGES, translations } from './translations'
import type { Language } from './types'

const STORAGE_KEY = 'dropship_landing_lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored === 'en' || stored === 'uk') {
        return stored
      }
    }
    return 'en'
  })

  const setLang = (newLang: Language) => {
    setLangState(newLang)
    try {
      localStorage.setItem(STORAGE_KEY, newLang)
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    const ogDesc = document.querySelector('meta[property="og:description"]')
    const ogTitle = document.querySelector('meta[property="og:title"]')

    if (metaDesc) metaDesc.setAttribute('content', t.meta.description)
    if (ogDesc) ogDesc.setAttribute('content', t.meta.description)
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title)
  }, [lang, t.meta.description, t.meta.title])

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t,
        product: t.product,
        languages: LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
