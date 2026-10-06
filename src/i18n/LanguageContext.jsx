import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './ui'

const STORAGE_KEY = 'ijmc-lang'
const LanguageContext = createContext(null)

function initialLanguage() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    // Storage can be unavailable (private mode); fall back to English.
  }
  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLanguage)
  const isRtl = lang === 'ar'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures.
    }
  }, [lang, isRtl])

  const t = useCallback(
    (key, vars) => {
      let text = ui[lang]?.[key] ?? ui.en[key] ?? key
      if (vars) {
        Object.entries(vars).forEach(([name, value]) => {
          text = text.replaceAll(`{${name}}`, value)
        })
      }
      return text
    },
    [lang],
  )

  const value = useMemo(
    () => ({ lang, isRtl, t, setLang, toggleLang: () => setLang((current) => (current === 'ar' ? 'en' : 'ar')) }),
    [lang, isRtl, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
