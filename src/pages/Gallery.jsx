import PageMeta from '../components/ui/PageMeta'
import { useLanguage } from '../features/i18n'
const photos = [
  ['room', 'Зал кофейни', 'Coffee shop interior'],
  ['machine', 'Кофемашина', 'Espresso machine'],
  ['table', 'Столик', 'Cafe table'],
  ['hero', 'Капучино', 'Cappuccino'],
  ['beans', 'Кофейные зёрна', 'Coffee beans'],
]
export default function Gallery() {
  const { t, lang } = useLanguage(),
    ru = lang === 'ru'
  return (
    <section className="mosaic">
      <PageMeta title={t('nav.gallery')} description={t('footer.disclaimer')} />
      <div>
        <small>{t('nav.gallery')}</small>
        <h1>
          {ru ? 'Атмосфера' : 'Inside'}
          <br />
          NOIR
        </h1>
      </div>
      {photos.map(([file, r, e]) => (
        <img key={file} src={'/' + file + '.webp'} alt={ru ? r : e} />
      ))}
    </section>
  )
}
