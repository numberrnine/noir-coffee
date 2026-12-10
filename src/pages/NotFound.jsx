import { Link } from 'react-router-dom'
import { useLanguage } from '../features/i18n/index.js'
import styles from './pages.module.css'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.notFoundWrap}>
        <span className="eyebrow">404 · NOIR</span>
        <h1>{t('notFound.title')}</h1>
        <p className={styles.introText}>{t('notFound.text')}</p>
        <div>
          <Link to="/" className="btn">{t('common.backHome')}</Link>
        </div>
      </div>
    </div>
  )
}
