import { Link } from 'react-router-dom'
import PageMeta from '../components/ui/PageMeta'
import { useLanguage } from '../features/i18n'
export default function About() {
  const { t, lang } = useLanguage(),
    ru = lang === 'ru'
  return (
    <section className="split">
      <PageMeta title={t('nav.about')} description={t('footer.disclaimer')} />
      <div>
        <small>{t('nav.about')}</small>
        <h1>
          {ru ? (
            <>
              Кофе.
              <br />
              Культура.
              <br />
              Атмосфера.
            </>
          ) : (
            <>
              Coffee.
              <br />
              Culture.
              <br />
              Atmosphere.
            </>
          )}
        </h1>
        <p>
          {ru
            ? 'В NOIR день начинается с тихого гула кофемолки. У окна можно задержаться с книгой, а за большим столом — встретиться с друзьями.'
            : 'At NOIR, the day starts with the soft hum of the grinder. Linger with a book by the window or meet friends at the long table.'}
        </p>
        <Link className="action" to="/gallery">
          {ru ? 'Смотреть галерею' : 'Explore gallery'}
        </Link>
      </div>
      <img
        src="/table.webp"
        alt={
          ru ? 'Столик под тёплым светом лампы' : 'A table under a warm lamp'
        }
      />
    </section>
  )
}
