import { useLanguage } from '../features/i18n/index.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import RevealText from '../components/ui/RevealText.jsx'
import styles from './pages.module.css'

export default function About() {
  const { t } = useLanguage()

  const values = [
    { index: '01', titleKey: 'about.value1Title', textKey: 'about.value1Text' },
    { index: '02', titleKey: 'about.value2Title', textKey: 'about.value2Text' },
    { index: '03', titleKey: 'about.value3Title', textKey: 'about.value3Text' },
  ]

  return (
    <div className={`container ${styles.page}`}>
      <PageTitle eyebrow="NOIR" title={t('about.title')} />

      <RevealText as="p" className={styles.aboutLead} type="lines">
        {t('about.lead')}
      </RevealText>

      <section className={styles.pageSection}>
        <h2>{t('about.storyTitle')}</h2>
        <p className={styles.introText}>{t('about.storyText')}</p>
      </section>

      <section className={styles.pageSection}>
        <h2>{t('about.valuesTitle')}</h2>
        <div className={styles.valuesGrid}>
          {values.map((v) => (
            <div key={v.index} className={styles.valueItem}>
              <span className={styles.valueIndex}>{v.index}</span>
              <h3 className={styles.valueTitle}>{t(v.titleKey)}</h3>
              <p className={styles.valueText}>{t(v.textKey)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
