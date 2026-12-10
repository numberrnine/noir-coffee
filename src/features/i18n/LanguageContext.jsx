import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import ru from './locales/ru.js'
import en from './locales/en.js'

const dictionaries = { ru, en }
const STORAGE_KEY = 'noir.lang'
const SUPPORTED = ['ru', 'en']
const DEFAULT_LANG = 'ru'

const LanguageContext = createContext(null)

function safeReadLang() {
  try {
    if (typeof window === 'undefined') return null
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && SUPPORTED.includes(stored)) return stored
  } catch {
    return null
  }
  return null
}

function readInitialLang() {
  const stored = safeReadLang()
  if (stored) return stored
  try {
    const nav = typeof window !== 'undefined' ? window.navigator?.language?.slice(0, 2) : null
    if (nav && SUPPORTED.includes(nav)) return nav
  } catch {
    return DEFAULT_LANG
  }
  return DEFAULT_LANG
}

function safeWriteLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* storage unavailable — ignore, keep in-memory state */
  }
}

function resolve(dict, key) {
  return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict)
}

function syncMetaDescription(text) {
  if (typeof document === 'undefined' || !text) return
  let tag = document.querySelector('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', 'description')
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', text)
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLang)

  useEffect(() => {
    safeWriteLang(lang)
    document.documentElement.lang = lang

    const meta = dictionaries[lang]?.meta
    if (meta?.title) document.title = meta.title
    if (meta?.description) syncMetaDescription(meta.description)
  }, [lang])

  const t = useCallback(
    (key, fallback = '') => {
      const value = resolve(dictionaries[lang], key)
      if (value === undefined) return fallback || key
      return value
    },
    [lang]
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggle: () => setLang((prev) => (prev === 'ru' ? 'en' : 'ru')),
      t,
      locales: SUPPORTED,
    }),
    [lang, t]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within <LanguageProvider>')
  return ctx
}
