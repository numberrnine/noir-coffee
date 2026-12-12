import { useMemo, useState } from 'react'
import { useLanguage } from '../features/i18n/index.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import { categories, menuItems } from '../data/menu.js'
import styles from './pages.module.css'

const categoryImages = {
  espressoBar: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',
  signature: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85',
  coldBrew: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85',
  matchaTea: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85',
  desserts: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85',
  bakery: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
  breakfast: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85',
}

const productImages = {
  espresso: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85',
  filter: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85',
  'flat-white': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85',
  cortado: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=85',
  sencha: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85',
  oolong: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1000&q=85',
  croissant: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
  cookie: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1000&q=85',
}

export default function Menu() {
  const { t } = useLanguage()
  const [active, setActive] = useState('all')
  const filtered = useMemo(
    () => (active === 'all' ? menuItems : menuItems.filter((i) => i.category === active)),
    [active]
  )

  return (
    <div className={`container ${styles.page} ${styles.menuPage}`}>
      <div className={styles.menuIntro}>
        <div>
          <span className="eyebrow">NOIR / MENU</span>
          <PageTitle eyebrow="" title={t('menu.title')} lead={t('menu.subtitle')} />
        </div>
        <p className={styles.breakfastNote}>{t('menu.breakfastNote', 'Завтраки подаются до 15:00')}</p>
      </div>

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
        <ul className={styles.menuGrid}>
          {filtered.map((item) => (
            <li key={item.id} className={styles.menuCard}>
              <div className={styles.menuCardImage}>
                <img src={productImages[item.id] || categoryImages[item.category]} alt={t(item.nameKey)} loading="lazy" />
                {item.featured && <span className={styles.signatureTag}>SIGNATURE</span>}
              </div>
              <div className={styles.menuCardMeta}>
                <span className={styles.menuIndex}>{item.index}</span>
                <span className={styles.menuName}>{t(item.nameKey)}</span>
                <span className={styles.menuPrice}>{item.price}</span>
              </div>
              <p className={styles.menuDesc}>{t(item.descKey)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
