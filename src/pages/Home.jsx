import { Link } from 'react-router-dom'
import { useLanguage } from '../features/i18n/index.js'
import RevealText from '../components/ui/RevealText.jsx'
import { menuItems } from '../data/menu.js'
import styles from './pages.module.css'

export default function Home() {
  const { t } = useLanguage()
  const featured = menuItems.filter((item) => item.featured)

  return (
    <div className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <div>
          <div className={styles.heroMeta}>
            <span className="eyebrow">NOIR</span>
            <span className="mono">Specialty · Concept</span>
          </div>
          <RevealText as="h1" className={styles.heroTitle} type="lines">
            {t('home.heroTitle')}
          </RevealText>
          <p className={styles.heroSub}>{t('home.heroSubtitle')}</p>
        </div>
        <div className={styles.heroActions}>
          <Link to="/menu" className="btn btn--solid">{t('home.ctaMenu')}</Link>
          <Link to="/reservations" className="btn">{t('home.ctaReserve')}</Link>
        </div>
      </section>

      <section className={`container ${styles.introGrid}`}>
        <h2 className={styles.introTitle}>{t('home.introTitle')}</h2>
        <p className={styles.introText}>{t('home.introText')}</p>
      </section>

      <section className={`container ${styles.pageSection}`}>
        <div className={styles.heroMeta}>
          <span className="eyebrow">{t('home.featuredTitle')}</span>
          <span className="mono">04</span>
        </div>
        <div className={styles.featuredGrid}>
          {featured.map((item) => (
            <div key={item.id} className={styles.featuredRow}>
              <span className={styles.featuredIndex}>{item.index}</span>
              <span className={styles.featuredName}>{t(item.nameKey)}</span>
              <span className={styles.featuredPrice}>{item.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
