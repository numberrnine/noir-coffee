import { useLanguage } from '../features/i18n/index.js'
import PageMeta from '../components/ui/PageMeta.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import styles from './pages.module.css'
const images=[
 {id:'g1',src:'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85',ru:'Кофе и утренний свет',en:'Coffee and morning light',shape:'tall'},
 {id:'g2',src:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=85',ru:'Чашка как маленький ритуал',en:'A cup as a small ritual',shape:'wide'},
 {id:'g3',src:'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=1000&q=85',ru:'Зёрна и текстуры',en:'Beans and textures',shape:'square'},
 {id:'g4',src:'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85',ru:'Тёплый интерьер',en:'A warm interior',shape:'tall'},
 {id:'g5',src:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',ru:'Слоёная выпечка',en:'Laminated pastry',shape:'wide'},
 {id:'g6',src:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85',ru:'Тихий момент',en:'A quiet moment',shape:'square'}
]
export default function Gallery(){
 const {t,lang}=useLanguage(),ru=lang==='ru'
 return <div className={'container '+styles.page+' '+styles.galleryPage}>
  <PageMeta title={ru?'Галерея':'Gallery'} description={ru?'Визуальные референсы и художественное направление концепции NOIR.':'Visual references and art direction for the NOIR coffee shop concept.'}/>
  <div className={styles.pageMasthead}><span className="eyebrow">NOIR / VISUAL NOTES</span><span className="mono">03 — GALLERY</span></div>
  <PageTitle eyebrow="" title={t('gallery.title')} lead={t('gallery.subtitle')}/>
  <div className={styles.galleryIntro}><p>{ru?'Подборка визуальных референсов для настроения NOIR: свет, фактура, кофе и детали. Это не фотографии реального заведения.':'A collection of visual references for the NOIR mood: light, texture, coffee and details. These are not photographs of a real venue.'}</p><span className="mono">MOODBOARD / UNSPLASH</span></div>
  <div className={styles.galleryGrid}>{images.map((item,index)=><figure key={item.id} className={styles['galleryItem_'+item.shape]}><div className={styles.galleryCell}><img src={item.src} alt={ru?item.ru:item.en} loading="lazy"/><span className={styles.galleryNumber}>0{index+1}</span></div><figcaption className={styles.galleryCaption}><span>{ru?item.ru:item.en}</span><span>↗</span></figcaption></figure>)}</div>
  <p className={styles.galleryDisclaimer}>{ru?'Все фотографии — сторонние визуальные референсы с Unsplash, использованные для передачи художественного направления концепта.':'All photographs are third-party visual references from Unsplash, used to communicate the concept’s art direction.'}</p>
 </div>
}
