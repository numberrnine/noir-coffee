import { Link } from 'react-router-dom'
import { useLanguage } from '../features/i18n/index.js'
import RevealText from '../components/ui/RevealText.jsx'
import { menuItems } from '../data/menu.js'
import styles from './pages.module.css'

const heroImage = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=88'
const productImages = {
  espresso: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85',
  filter: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85',
  'flat-white': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=85',
  cortado: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=85',
}

export default function Home() {
  const { t } = useLanguage()
  const featured = menuItems.filter((item) => item.featured)

  return (
    <div className={styles.page}>
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroCopy}>
          <div className={styles.heroMeta}>
            <span className="eyebrow">SPECIALTY COFFEE SHOP</span>
            <span className="mono">NOIR · EST. CONCEPT</span>
          </div>
          <RevealText as="h1" className={styles.heroTitle} type="lines">
            {t('home.heroTitle')}
          </RevealText>
          <p className={styles.heroSub}>{t('home.heroSubtitle')}</p>
          <div className={styles.heroActions}>
            <Link to="/menu" className="btn btn--solid">{t('home.ctaMenu')}</Link>
            <Link to="/reservations" className="btn">{t('home.ctaReserve')}</Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img src={heroImage} alt="Кофе в керамической чашке в мягком направленном свете" fetchPriority="high" />
          <span className={styles.heroVisualNote}>01 / THE NOIR EXPERIENCE</span>
        </div>
        <a className={styles.scrollCue} href="#noir-intro"><span />SCROLL</a>
      </section>

      <section id="noir-intro" className={`container ${styles.introGrid}`}>
        <h2 className={styles.introTitle}>{t('home.introTitle')}</h2>
        <p className={styles.introText}>{t('home.introText')}</p>
      </section>

      <section className={`container ${styles.pageSection}`}>
        <div className={styles.sectionHeading}>
          <div>
            <span className="eyebrow">{t('home.featuredTitle')}</span>
            <h2>{t('home.signatureTitle', 'Signature selection')}</h2>
          </div>
          <Link to="/menu" className={styles.textLink}>{t('home.allMenu', 'Всё меню')} ↗</Link>
        </div>
        <div className={styles.signatureGrid}>
          {featured.map((item, index) => (
            <article key={item.id} className={styles.signatureCard}>
              <Link to="/menu" className={styles.signatureImage}>
                <img src={productImages[item.id] || heroImage} alt={t(item.nameKey)} loading="lazy" />
                <span className={styles.signatureTag}>NOIR SELECTION</span>
              </Link>
              <div className={styles.signatureInfo}>
                <span className={styles.featuredIndex}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.featuredName}>{t(item.nameKey)}</span>
                <span className={styles.featuredPrice}>{item.price}</span>
              </div>
              <p className={styles.signatureDescription}>{t(item.descKey)}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
