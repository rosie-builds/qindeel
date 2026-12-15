import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { content } from './content.js'

const LangCtx = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('qindeel:lang')
    if (saved === 'ar' || saved === 'en') return saved
  } catch (e) {}
  return 'ar'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('qindeel:lang', lang)
    } catch (e) {}
  }, [lang])

  const value = useMemo(() => {
    const t = content[lang]
    return {
      lang,
      setLang,
      t,
      toggle: () => setLang((l) => (l === 'ar' ? 'en' : 'ar')),
      num: (n, digits = 0) =>
        new Intl.NumberFormat('en-US', {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        }).format(n),
    }
  }, [lang])

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export function useI18n() {
  const ctx = useContext(LangCtx)
  if (!ctx) throw new Error('useI18n outside provider')
  return ctx
}
