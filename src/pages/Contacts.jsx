import { useLanguage } from '../features/i18n/index.js'
import PageMeta from '../components/ui/PageMeta.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import { contacts } from '../data/contacts.js'
import styles from './pages.module.css'
export default function Contacts(){
 const {t,lang}=useLanguage(),ru=lang==='ru'
 const rows=[{label:t('contacts.addressTitle'),value:contacts.address},{label:t('contacts.hoursTitle'),value:contacts.hours},{label:t('contacts.phoneTitle'),value:contacts.phone},{label:t('contacts.emailTitle'),value:contacts.email}]
 return <div className={'container '+styles.page+' '+styles.contactsPage}>
  <PageMeta title={ru?'Контакты':'Contacts'} description={ru?'Демонстрационные контактные данные концептуальной кофейни NOIR.':'Demonstration contact details for the fictional NOIR coffee shop.'}/>
  <div className={styles.pageMasthead}><span className="eyebrow">NOIR / FIND US</span><span className="mono">04 — CONTACTS</span></div>
  <PageTitle eyebrow="" title={t('contacts.title')} lead={t('contacts.subtitle')}/>
  <div className={styles.contactsLayout}>
   <div className={styles.contactsIntro}><span className="eyebrow">{ru?'БУДЕМ РАДЫ ВСТРЕЧЕ':'WE WOULD LOVE TO MEET'}</span><h2>{ru?'Ваш следующий кофейный момент начинается здесь.':'Your next coffee moment starts here.'}</h2><p>{ru?'NOIR — вымышленная кофейня. Контактные данные ниже приведены исключительно как демонстрационные примеры.':'NOIR is a fictional coffee shop. The contact details below are demonstration placeholders only.'}</p></div>
   <div className={styles.contactsDetails}>{rows.map(row=><div key={row.label} className={styles.contactRow}><span className={styles.contactLabel}>{row.label}</span><span className={styles.contactValue}>{row.value}</span></div>)}</div>
  </div>
  <div className={styles.mapPanel}><div className={styles.mapPattern}></div><div className={styles.mapLabel}><span className="eyebrow">{ru?'ЛОКАЦИЯ / ДЕМО':'LOCATION / DEMO'}</span><h3>NOIR</h3><p>{ru?'Здесь будет карта после подтверждения реального адреса.':'A map can be added once a real address is confirmed.'}</p></div><span className={styles.mapCoordinates}>NOT A REAL LOCATION / CONCEPT ONLY</span></div>
  <p className={styles.contactsDisclaimer}>{t('contacts.disclaimer')}</p>
 </div>
}
