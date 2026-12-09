import { useMemo, useState } from 'react'
import { useLanguage } from '../features/i18n/index.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import { categories, menuItems } from '../data/menu.js'
import styles from './pages.module.css'

export default function Menu() {
  const { t } = useLanguage()
  const [active, setActive] = useState('all')

  const filtered = useMemo(
    () => (active === 'all' ? menuItems : menuItems.filter((i) => i.category === active)),
    [active]
  )

  return (
    <div className={`container ${styles.page}`}>
      <PageTitle eyebrow="NOIR" title={t('menu.title')} lead={t('menu.subtitle')} />

      <div className={styles.filters} role="group" aria-label={t('menu.title')}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={active === cat}
            className={`${styles.filterBtn}${active === cat ? ` ${styles.filterBtnActive}` : ''}`}
            onClick={() => setActive(cat)}
          >
            {t(`menu.filter${cat.charAt(0).toUpperCase()}${cat.slice(1)}`)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className={styles.menuEmpty}>{t('menu.empty')}</p>
      ) : (
        <ul className={styles.menuList}>
          {filtered.map((item) => (
            <li key={item.id} className={styles.menuRow}>
              <span className={styles.menuIndex}>{item.index}</span>
              <span className={styles.menuName}>{t(item.nameKey)}</span>
              <span className={styles.menuPrice}>{item.price}</span>
              <span className={styles.menuDesc}>{t(item.descKey)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
