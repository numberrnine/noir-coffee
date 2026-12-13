import { TextAnimate } from '../components/magicui/TextAnimate'
import { ShimmerButton, AnimatedShinyText } from '../components/magicui/Accents'
import { timing } from '../features/animations/timing'
import { Link } from 'react-router-dom'
import PageMeta from '../components/ui/PageMeta'
import { useLanguage } from '../features/i18n'
export default function Home() {
  const { lang, t } = useLanguage()
  const ru = lang === 'ru'
  return (
    <>
      <PageMeta
        title={ru ? 'Главная' : 'Home'}
        description={
          ru
            ? 'Концепция кофейни NOIR в Чебоксарах'
            : 'NOIR coffee shop concept in Cheboksary'
        }
      />
      <section className="hero">
        <picture>
          <img
            src="/hero.webp"
            width="1536"
            height="1024"
            fetchpriority="high"
            alt=""
          />
        </picture>
        <small>
          <AnimatedShinyText>Specialty coffee shop</AnimatedShinyText>
        </small>
        <h1
          aria-label={
            ru ? 'Больше, чем просто кофе.' : 'More than just coffee.'
          }
        >
          <TextAnimate>{ru ? 'Больше, чем' : 'More than'}</TextAnimate>{' '}
          <TextAnimate delay={timing.stagger * 2}>
            {ru ? 'просто кофе.' : 'just coffee.'}
          </TextAnimate>
        </h1>
        <p>
          {ru ? 'Атмосфера. Вкус. Культура.' : 'Atmosphere. Taste. Culture.'}
        </p>
        <div className="choices">
          <Link className="action fill" to="/menu">
            {ru ? 'Открыть меню' : 'View menu'}
          </Link>
          <ShimmerButton as={Link} className="action" to="/reservations">
            {ru ? 'Забронировать стол' : 'Reserve a table'}
          </ShimmerButton>
        </div>
        <a href="#story" className="scroll">
          Scroll
        </a>
      </section>
      <section id="story" className="split">
        <div>
          <small>NOIR</small>
          <h2>{ru ? 'Кофе и пространство' : 'Coffee and space'}</h2>
          <p>{t('hours.daily')}</p>
          <Link className="action" to="/about">
            {ru ? 'О нас' : 'About us'}
          </Link>
        </div>
        <img loading="lazy" src="/room.webp" alt="" />
      </section>
    </>
  )
}
