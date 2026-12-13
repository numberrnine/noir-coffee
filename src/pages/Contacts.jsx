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
        <p>{ru ? 'ул. Ленина, 24 · Чебоксары' : '24 Lenin St · Cheboksary'}</p>
        <p>{ru ? 'Ежедневно с 08:00 до 23:00' : 'Daily from 8 am to 11 pm'}</p>
        <p className="note">
          {ru
            ? 'Вымышленная кофейня. Адрес, схема и часы работы приведены для примера.'
            : 'Fictional café. Address, map and hours are for illustration only.'}
        </p>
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
