import { Link } from 'react-router-dom'
import { useLanguage } from '../../features/i18n/index.js'
import { navItems } from '../../router/routes.jsx'
import styles from './Footer.module.css'
export default function Footer(){
 const {t,lang}=useLanguage(),year=new Date().getFullYear()
 return <footer className={styles.footer}><div className={styles.inner}>
  <div className={styles.brandBlock}><Link to="/" className={styles.brand}>NOIR</Link><p className={styles.tagline}>{lang==='ru'?'Больше, чем просто кофе.':'More than just coffee.'}</p><p>{t('hours.daily')}</p><p className={styles.note}>{t('footer.disclaimer')}</p></div>
  <div className={styles.col}><h2 className={styles.colTitle}>{t('footer.nav')}</h2><ul className={styles.list}>{navItems.map(item=><li key={item.to}><Link to={item.to} className={styles.link}>{t('nav.'+item.key)}</Link></li>)}</ul></div>
  <div className={styles.col}><h2 className={styles.colTitle}>{lang==='ru'?'ПРОЕКТ':'PROJECT'}</h2><ul className={styles.list}><li><Link to="/about" className={styles.link}>{lang==='ru'?'О концепции':'About the concept'}</Link></li><li><Link to="/gallery" className={styles.link}>{lang==='ru'?'Визуальное направление':'Visual direction'}</Link></li><li><Link to="/contacts" className={styles.link}>{lang==='ru'?'Демонстрационные данные':'Demo details'}</Link></li></ul></div>
 </div><div className={styles.bottom}><span className="mono">© {year} NOIR / {t('footer.rights')}</span><span className="mono">{t('common.conceptNote')}</span></div></footer>
}
