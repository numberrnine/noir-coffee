import { useMemo, useState } from 'react'
import { useLanguage } from '../features/i18n/index.js'
import PageMeta from '../components/ui/PageMeta.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import { categories, categoryLabels, menuItems } from '../data/menu.js'
import styles from './pages.module.css'

export default function Menu() {
  const { t, lang } = useLanguage()
  const [active, setActive] = useState('all')
  const filtered = useMemo(() => active === 'all' ? menuItems : menuItems.filter((item) => item.category === active), [active])
  const ru = lang === 'ru'
  return (
    <div className={'container ' + styles.page + ' ' + styles.menuPage}>
      <PageMeta title={lang==='ru'?'Меню':'Menu'} description={lang==='ru'?'Концептуальное меню NOIR: эспрессо, авторские напитки, матча, чай, десерты, выпечка и завтраки.':'Explore the NOIR concept menu: espresso, signature drinks, matcha, tea, desserts, pastry and breakfast.'}/>
      <div className={styles.menuHero}>
        <span className="eyebrow">NOIR / MENU</span>
        <div className={styles.menuHeroBottom}><PageTitle eyebrow="" title={t('menu.title')} lead={t('menu.subtitle')}/><p className={styles.menuHeroNote}>{ru?'Кофе, авторские напитки и то, что хочется оставить на десерт.':'Coffee, signature drinks and something to save room for.'}</p></div>
        <div className={styles.menuMeta}><span className="mono">07 CATEGORIES</span><span className="mono">{String(menuItems.length).padStart(2,'0')} {ru?'ПОЗИЦИЙ':'ITEMS'}</span><span className="mono">{ru?'ЗАВТРАКИ ДО 15:00':'BREAKFAST UNTIL 3 PM'}</span></div>
      </div>
      <div className={styles.menuToolbar}><span className="eyebrow">{ru?'ПОЗИЦИИ МЕНЮ':'MENU SELECTION'}</span><div className={styles.filters} role="group" aria-label={t('menu.title')}>
        {categories.map(category=><button key={category} type="button" aria-pressed={active===category} className={styles.filterBtn + (active===category?' '+styles.filterBtnActive:'')} onClick={()=>setActive(category)}>{categoryLabels[category][lang]}</button>)}
      </div></div>
      <ul className={styles.menuGrid}>{filtered.map(item=><li key={item.id} className={styles.menuCard}>
        <div className={styles.menuCardImage}>{item.image?<img src={item.image} alt={item.name[lang]} loading="lazy"/>:<div className={styles.productPlaceholder} role="img" aria-label={(ru?'Фотография ':'Photo of ')+item.name[lang]+(ru?' будет добавлена':' coming soon')}><span className={styles.placeholderBrand}>NOIR / {item.index}</span><span className={styles.placeholderName}>{item.name[lang]}</span><span className={styles.placeholderNote}>{categoryLabels[item.category][lang]}</span></div>}{item.featured&&<span className={styles.signatureTag}>SIGNATURE</span>}</div>
        <div className={styles.menuCardMeta}><span className={styles.menuIndex}>{item.index}</span><h3 className={styles.menuName}>{item.name[lang]}</h3><span className={styles.menuPrice}>{item.price==='···'?'—':item.price}</span></div><p className={styles.menuDesc}>{item.description[lang]}</p>
      </li>)}</ul>
      <p className={styles.menuDisclaimer}>{ru?'Концептуальное меню. Цены и составы не опубликованы; изображения продуктов будут добавлены после отдельной фотосъёмки.':'Concept menu. Prices and full ingredients are not published; product photography will be added after a dedicated shoot.'}</p>
    </div>
  )
}
