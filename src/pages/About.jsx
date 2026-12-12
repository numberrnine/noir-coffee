import { useLanguage } from '../features/i18n/index.js'
import PageMeta from '../components/ui/PageMeta.jsx'
import PageTitle from '../components/ui/PageTitle.jsx'
import styles from './pages.module.css'
const image='https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1500&q=85'
export default function About(){
 const {t,lang}=useLanguage(),ru=lang==='ru'
 const values=ru?[['01','Внимание к зерну','Вкус начинается с выбора и раскрывается в деталях приготовления.'],['02','Своя мера времени','Не каждый момент нужно ускорять. Иногда лучший сервис — дать ему пространство.'],['03','Честная простота','Ничего лишнего в чашке, подаче и общении.']]:[['01','Respect the bean','Flavour begins with a thoughtful choice and lives in the details.'],['02','Time at your pace','Not every moment needs to be hurried. Sometimes good service is room to breathe.'],['03','Honest simplicity','Nothing unnecessary in the cup, the setting or the conversation.']]
 return <div className={'container '+styles.page+' '+styles.aboutPage}>
  <PageMeta title={ru?'О концепции':'About the concept'} description={ru?'Философия NOIR — концептуальной specialty-кофейни: внимание к зерну, ремеслу и атмосфере.':'Discover the NOIR specialty coffee concept: respect for the bean, craft and atmosphere.'}/>
  <div className={styles.pageMasthead}><span className="eyebrow">NOIR / THE IDEA</span><span className="mono">02 — ABOUT THE CONCEPT</span></div>
  <PageTitle eyebrow="" title={t('about.title')} lead={t('about.lead')}/>
  <section className={styles.aboutOpening}><p className={styles.aboutStatement}>{ru?'Кофе — повод остановиться. Пространство — причина остаться.':'Coffee is a reason to pause. The space is a reason to stay.'}</p><div className={styles.aboutBody}><h2>{ru?'Философия простых вещей':'The art of the everyday'}</h2><p>{t('about.storyText')}</p><p>{ru?'NOIR задуман как пространство, в котором современная кофейная культура звучит спокойно и уверенно. Мы исследуем баланс между точностью ремесла и теплом человеческого опыта.':'NOIR is imagined as a space where contemporary coffee culture feels calm and confident. The concept explores a balance between craft precision and the warmth of human experience.'}</p></div></section>
  <figure className={styles.aboutImage}><img src={image} alt={ru?'Интерьер кофейни как визуальный референс концепции NOIR':'Coffee shop interior as a visual reference for the NOIR concept'} loading="lazy"/><figcaption><span>VISUAL REFERENCE / UNSPLASH</span><span>03 — SPACE & LIGHT</span></figcaption></figure>
  <section className={styles.valuesSection}><div className={styles.sectionEyebrow}><span className="eyebrow">{t('about.valuesTitle')}</span><span className="mono">04 / OUR PRINCIPLES</span></div><div className={styles.valuesGrid}>{values.map(([index,title,text])=><article key={index} className={styles.valueItem}><span className={styles.valueIndex}>{index}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
  <section className={styles.aboutEnd}><p>{ru?'NOIR — вымышленный проект, созданный для демонстрации брендинга и цифрового опыта.':'NOIR is a fictional concept created to demonstrate brand identity and digital experience.'}</p></section>
 </div>
}
