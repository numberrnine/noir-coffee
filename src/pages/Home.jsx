import { Link } from 'react-router-dom'
import { useLanguage } from '../features/i18n/index.js'
import PageMeta from '../components/ui/PageMeta.jsx'
import { menuItems } from '../data/menu.js'
import styles from './pages.module.css'

const heroImage = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1900&q=88'
const breakfastImage = 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85'

export default function Home() {
  const { t, lang } = useLanguage()
  const featured = menuItems.filter((item) => item.featured)
  const ru = lang === 'ru'
  const copy = ru ? {
    kicker:'SPECIALTY COFFEE / EVERYDAY RITUAL', intro:'Место, где вкус встречается с тишиной.',
    introText:'NOIR — концепция современной specialty-кофейни. Здесь важны не только зерно и техника, но и пауза между делами, разговоры без спешки и внимание к деталям.',
    signature:'Авторский взгляд на кофе', signatureText:'Четыре фирменных напитка — четыре разных настроения. Знакомые вкусы, собранные по-новому.',
    breakfast:'Утро начинается здесь', breakfastText:'Завтраки, свежая выпечка и чашка, ради которой хочется немного замедлиться. Завтраки в концепции подаются до 15:00.',
    ritual:'Не торопись. Почувствуй момент.', ritualText:'Тёплый свет, тактильные материалы, спокойная музыка и внимание к тому, что в чашке.',
    visit:'Найди свой ритм в NOIR', visitText:'Посмотри меню и представь свой следующий кофейный ритуал.'
  } : {
    kicker:'SPECIALTY COFFEE / EVERYDAY RITUAL', intro:'A place where flavour meets stillness.',
    introText:'NOIR is a concept for a contemporary specialty coffee shop. It is about more than beans and technique: a pause between plans, unhurried conversations and attention to detail.',
    signature:'A signature point of view', signatureText:'Four house drinks, four different moods. Familiar flavours, thoughtfully reimagined.',
    breakfast:'Let the morning linger', breakfastText:'Breakfast, fresh pastry and a cup worth slowing down for. In this concept, breakfast is served until 3 PM.',
    ritual:'Slow down. Take it in.', ritualText:'Warm light, tactile materials, a calm soundtrack and attention to what is in your cup.',
    visit:'Find your rhythm at NOIR', visitText:'Explore the menu and imagine your next coffee ritual.'
  }
  return (
    <div className={styles.home}>
      <PageMeta title={lang==='ru'?'Больше, чем просто кофе':'More than just coffee'} description={lang==='ru'?'NOIR — концепция современной specialty-кофейни с авторскими напитками, завтраками и десертами.':'NOIR is a contemporary specialty coffee shop concept with signature drinks, breakfast and desserts.'}/>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.heroMeta}><span className="eyebrow">{copy.kicker}</span><span className="mono">CHEBOKSARY / CONCEPT 01</span></div>
          <p className={styles.heroOverline}>NOIR — {ru ? 'КОФЕЙНАЯ КУЛЬТУРА' : 'COFFEE CULTURE'}</p>
          <h1 className={styles.heroTitle}>{t('home.heroTitle')}</h1>
          <p className={styles.heroSub}>{t('home.heroSubtitle')}</p>
          <div className={styles.heroActions}>
            <Link to="/menu" className="btn btn--solid">{t('home.ctaMenu')} <span aria-hidden="true">↗</span></Link>
            <Link to="/about" className="btn btn--light">{ru ? 'О концепции' : 'Our concept'}</Link>
          </div>
          <span className={styles.heroFootnote}>01 — 06 <span>{ru ? 'МЕСТО ДЛЯ СВОЕГО МОМЕНТА' : 'A PLACE FOR YOUR MOMENT'}</span></span>
        </div>
        <div className={styles.heroVisual}><img src={heroImage} alt={ru ? 'Кофейная чашка в мягком утреннем свете — визуальный образ концепции NOIR' : 'A coffee cup in soft morning light — visual mood for the NOIR concept'} fetchPriority="high"/><span className={styles.imageCredit}>VISUAL MOOD / UNSPLASH</span></div>
      </section>
      <section className={styles.introSection}>
        <div className={styles.sectionEyebrow}><span className="eyebrow">{ru ? 'ФИЛОСОФИЯ NOIR' : 'THE NOIR PHILOSOPHY'}</span><span className="mono">01 / THE IDEA</span></div>
        <div className={styles.introGrid}><h2>{copy.intro}</h2><p>{copy.introText}</p></div>
      </section>
      <section className={styles.signatureSection}>
        <div className={styles.sectionHeader}><div><span className="eyebrow">{t('home.featuredTitle')}</span><h2>{copy.signature}</h2><p>{copy.signatureText}</p></div><Link to="/menu" className={styles.arrowLink}>{ru ? 'Смотреть меню' : 'Explore menu'} <span>↗</span></Link></div>
        <div className={styles.signatureGrid}>
          {featured.map((item,index)=><article key={item.id} className={styles.signatureCard}>
            <Link to="/menu" className={styles.signatureImage} aria-label={(ru?'Открыть меню: ':'Open menu: ') + item.name[lang]}>
              <div className={styles.productPlaceholder}><span className={styles.placeholderBrand}>NOIR / 0{index+1}</span><span className={styles.placeholderName}>{item.name[lang]}</span><span className={styles.placeholderNote}>SIGNATURE SERIES</span></div><span className={styles.cardArrow}>↗</span>
            </Link>
            <div className={styles.signatureInfo}><span>{item.name[lang]}</span><span className="mono">0{index+1}</span></div><p>{item.description[lang]}</p>
          </article>)}
        </div>
      </section>
      <section className={styles.breakfastSection}>
        <div className={styles.breakfastVisual}><img src={breakfastImage} alt={ru?'Свежая выпечка как визуальный образ завтрака в NOIR':'Fresh pastry as a visual reference for NOIR breakfast'} loading="lazy"/><span className={styles.imageCredit}>VISUAL MOOD / UNSPLASH</span></div>
        <div className={styles.breakfastCopy}><span className="eyebrow">{ru?'ЗАВТРАКИ ДО 15:00':'BREAKFAST UNTIL 3 PM'}</span><h2>{copy.breakfast}</h2><p>{copy.breakfastText}</p><Link to="/menu" className="btn">{ru?'Выбрать завтрак':'Find your breakfast'} <span>↗</span></Link></div>
      </section>
      <section className={styles.ritualSection}><span className="eyebrow">{ru?'АТМОСФЕРА':'THE ATMOSPHERE'}</span><h2>{copy.ritual}</h2><p>{copy.ritualText}</p><Link to="/gallery" className={styles.arrowLink}>{ru?'Смотреть визуальную галерею':'View visual gallery'} <span>↗</span></Link></section>
      <section className={styles.visitSection}><div><span className="eyebrow">NOIR / YOUR MOMENT</span><h2>{copy.visit}</h2><p>{copy.visitText}</p></div><Link to="/contacts" className="btn btn--light">{ru?'Контакты проекта':'Project details'} <span>↗</span></Link></section>
    </div>
  )
}
