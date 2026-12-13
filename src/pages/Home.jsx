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
        <small>Specialty coffee shop</small>
        <h1>
          {ru ? (
            <>
              Больше, чем
              <br />
              просто кофе.
            </>
          ) : (
            <>
              More than
              <br />
              just coffee.
            </>
          )}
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
        <img src="/room.webp" alt="" />
      </section>
    </>
  )
}
