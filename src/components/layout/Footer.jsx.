import { Link } from 'react-router-dom'
import { useLanguage } from '../../features/i18n/index.js'
import { navItems } from '../../router/routes.jsx'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <span className={styles.brand}>NOIR</span>
          <p className={styles.tagline}>A different kind of everyday.</p>
          <p className={styles.note}>{t('footer.disclaimer')}</p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>{t('footer.nav')}</h4>
          <ul className={styles.list}>
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.link}>
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>{t('footer.social')}</h4>
          <ul className={styles.list}>
            <li><span className={styles.linkMuted}>Instagram — demo</span></li>
            <li><span className={styles.linkMuted}>Telegram — demo</span></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span className="mono">{year} · {t('footer.rights')}</span>
        <span className="mono">{t('common.conceptNote')}</span>
      </div>
    </footer>
  )
}
