import { Line } from '../features/animations/Editorial'
import { Link } from 'react-router-dom'
import PageMeta from '../components/ui/PageMeta'
import { useLanguage } from '../features/i18n'
export default function Home() {
  const ru = useLanguage().lang === 'ru'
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
          <source
            media="(max-aspect-ratio: 4/5)"
            srcSet="/images/hero/mobile.webp 864w, /images/hero/small.webp 432w"
            sizes="100vw"
          />
          <img
            src="/images/hero/desktop.webp"
            width="1536"
            height="864"
            fetchpriority="high"
            alt=""
          />
        </picture>
        <small>Specialty coffee shop</small>
        <h1
          aria-label={
            ru ? 'Больше, чем просто кофе.' : 'More than just coffee.'
          }
        >
          <Line>{ru ? 'Больше, чем' : 'More than'}</Line>
          <Line>{ru ? 'просто кофе.' : 'just coffee.'}</Line>
        </h1>
        <p>
          {ru ? 'Атмосфера. Вкус. Культура.' : 'Atmosphere. Taste. Culture.'}
        </p>
        <div className="choices">
          <Link className="action fill" to="/menu">
            {ru ? 'Открыть меню' : 'View menu'}
          </Link>
          <Link className="action" to="/reservations">
            {ru ? 'Забронировать стол' : 'Reserve a table'}
          </Link>
        </div>
        <a href="#story" className="scroll">
          Scroll
        </a>
      </section>
      <section id="story" className="split">
        <div>
          <small>NOIR</small>
          <h2>{ru ? 'Кофе и пространство' : 'Coffee and space'}</h2>
          <Link className="action" to="/about">
            {ru ? 'О нас' : 'About us'}
          </Link>
        </div>
        <img loading="lazy" src="/room.webp" alt="" />
      </section>
    </>
  )
}
