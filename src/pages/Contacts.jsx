import Share from '../components/ui/Share'
import PageMeta from '../components/ui/PageMeta'
import { useLanguage } from '../features/i18n'
export default function Contacts() {
  const { t, lang } = useLanguage(),
    ru = lang === 'ru'
  return (
    <section className="split contact">
      <PageMeta
        title={t('nav.contacts')}
        description={t('footer.disclaimer')}
      />
      <div>
        <small>{t('nav.contacts')}</small>
        <h1>
          {ru ? (
            <>
              Будем
              <br />
              на связи
            </>
          ) : (
            <>
              Get in
              <br />
              touch
            </>
          )}
        </h1>
        <p>
          {ru ? 'Чебоксары' : 'Cheboksary'}
          <br />
          {ru
            ? 'Адрес и часы работы не указаны.'
            : 'Address and hours are not listed.'}
        </p>
        <p className="note">
          {ru
            ? 'NOIR — концепт вымышленной кофейни. Схема условная.'
            : 'NOIR is a fictional café concept. Map for illustration only.'}
        </p>
        <div className="sharing">
          {ru ? 'Поделиться' : 'Share'}
          <Share />
        </div>
      </div>
      <div className="map" aria-hidden="true">
        <svg viewBox="0 0 32 40">
          <path
            d="M16 39Q2 20 2 15a14 14 0 1 1 28 0Q30 20 16 39"
            fill="currentColor"
          />
          <circle cx="16" cy="15" r="6" fill="#181411" />
        </svg>
      </div>
      <img src="/room.webp" alt="" />
    </section>
  )
}
