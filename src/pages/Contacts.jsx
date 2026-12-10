import { useLanguage } from '../features/i18n/index.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import { contacts } from '../data/contacts.js'
import styles from './pages.module.css'

export default function Contacts() {
  const { t } = useLanguage()

  const rows = [
    { labelKey: 'contacts.addressTitle', value: contacts.address },
    { labelKey: 'contacts.hoursTitle', value: contacts.hours },
    { labelKey: 'contacts.phoneTitle', value: contacts.phone, href: `tel:${contacts.phone.replace(/[^+\d]/g, '')}` },
    { labelKey: 'contacts.emailTitle', value: contacts.email, href: `mailto:${contacts.email}` },
  ]

  return (
    <div className={`container ${styles.page}`}>
      <PageTitle
        eyebrow="NOIR"
        title={t('contacts.title')}
        lead={t('contacts.subtitle')}
      />

      <div className={styles.contactsGrid}>
        {rows.map((row) => (
          <div key={row.labelKey} className={styles.contactRow}>
            <span className={styles.contactLabel}>{t(row.labelKey)}</span>
            {row.href ? (
              <a href={row.href} className={styles.contactValue}>{row.value}</a>
            ) : (
              <span className={styles.contactValue}>{row.value}</span>
            )}
          </div>
        ))}
      </div>

      <p className={styles.contactsDisclaimer}>{t('contacts.disclaimer')}</p>
    </div>
  )
}
