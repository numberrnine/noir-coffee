import { useMemo, useState } from 'react'
import { useLanguage } from '../features/i18n/index.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import { categories, categoryLabels, menuItems } from '../data/menu.js'
import styles from './pages.module.css'

export default function Menu() {
  const { t, lang } = useLanguage()
  const [active, setActive] = useState('all')
  const filtered = useMemo(
    () => (active === 'all' ? menuItems : menuItems.filter((item) => item.category === active)),
    [active]
  )

  return (
    <div className={`container ${styles.page} ${styles.menuPage}`}>
      <div className={styles.menuIntro}>
        <div>
          <span className="eyebrow">NOIR / MENU</span>
          <PageTitle eyebrow="" title={t('menu.title')} lead={t('menu.subtitle')} />
        </div>
        <p className={styles.breakfastNote}>{lang === 'ru' ? 'Завтраки подаются до 15:00' : 'Breakfast served until 3 PM'}</p>
      </div>

      <div className={styles.filters} role="group" aria-label={t('menu.title')}>
        {categories.map((category) => (
          <button key={category} type="button" aria-pressed={active === category}
            className={`${styles.filterBtn}${active === category ? ` ${styles.filterBtnActive}` : ''}`}
            onClick={() => setActive(category)}>
            {categoryLabels[category][lang]}
          </button>
        ))}
      </div>

      <ul className={styles.menuGrid}>
        {filtered.map((item) => (
          <li key={item.id} className={styles.menuCard}>
            <div className={styles.menuCardImage}>
              {item.image ? <img src={item.image} alt={item.name[lang]} loading="lazy" /> : (
                <div className={styles.productPlaceholder} role="img" aria-label={lang === 'ru' ? `Фотография ${item.name.ru} будет добавлена` : `Photo of ${item.name.en} coming soon`}>
                  <span className={styles.placeholderBrand}>NOIR</span>
                  <span className={styles.placeholderName}>{item.name[lang]}</span>
                  <span className={styles.placeholderNote}>PHOTO / {item.index}</span>
                </div>
              )}
              {item.featured && <span className={styles.signatureTag}>SIGNATURE</span>}
            </div>
            <div className={styles.menuCardMeta}>
              <span className={styles.menuIndex}>{item.index}</span>
              <span className={styles.menuName}>{item.name[lang]}</span>
              <span className={styles.menuPrice}>{item.price}</span>
            </div>
            <p className={styles.menuDesc}>{item.description[lang]}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
