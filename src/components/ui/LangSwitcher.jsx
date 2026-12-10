import { useLanguage } from '../../features/i18n/index.js'

export default function LangSwitcher({ className = '' }) {
  const { lang, setLang, locales, t } = useLanguage()

  return (
    <div
      className={`lang-switcher ${className}`.trim()}
      role="group"
      aria-label={t('common.switchLang')}
    >
      {locales.map((code, i) => (
        <span key={code} className="lang-switcher__item">
          {i > 0 && <span className="lang-switcher__sep" aria-hidden="true">/</span>}
          <button
            type="button"
            className={`lang-switcher__btn${lang === code ? ' is-active' : ''}`}
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            aria-label={code === 'ru' ? 'Русский' : 'English'}
          >
            {code === 'ru' ? t('common.langRu') : t('common.langEn')}
          </button>
        </span>
      ))}
    </div>
  )
}
