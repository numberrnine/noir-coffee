import { useLanguage } from '../features/i18n/index.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import { galleryItems } from '../data/gallery.js'
import styles from './pages.module.css'

export default function Gallery() {
  const { t } = useLanguage()

  return (
    <div className={`container ${styles.page}`}>
      <PageTitle eyebrow="NOIR" title={t('gallery.title')} lead={t('gallery.subtitle')} />

      {galleryItems.length === 0 ? (
        <p className={styles.menuEmpty}>{t('gallery.empty')}</p>
      ) : (
        <div className={styles.galleryGrid}>
          {galleryItems.map((item) => (
            <figure key={item.id}>
              <div className={styles.galleryCell}>
                {item.src ? (
                  <img src={item.src} alt={t(item.altKey)} loading="lazy" />
                ) : (
                  <span className={styles.galleryPlaceholder}>
                    {t('gallery.empty')} · {item.index}
                  </span>
                )}
              </div>
              <figcaption className={styles.galleryCaption}>
                <span>{t(item.captionKey)}</span>
                <span>{item.index}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  )
}
