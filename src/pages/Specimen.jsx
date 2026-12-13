import '@fontsource/prata'
import '@fontsource/oranienbaum'
import '@fontsource-variable/golos-text'
import '@fontsource-variable/onest'
import '@fontsource/cormorant-garamond'
import '@fontsource-variable/manrope'
import { menuItems } from '../data/menu'
import s from './Specimen.module.css'
const pairs = [
  ['Prata', 'Golos Text Variable', '-.035em'],
  ['Oranienbaum', 'Onest Variable', '-.026em'],
  ['Cormorant Garamond', 'Manrope Variable', '-.04em'],
]
export default function Specimen() {
  const [display, body, tracking] =
    pairs[new URLSearchParams(location.search).get('pair')] || pairs[0]
  const item = menuItems.find((i) => i.id === 'pistachio-cloud')
  return (
    <main
      className={s.sheet}
      style={{ '--d': display, '--b': body, '--t': tracking }}
    >
      <header>
        NOIR{' '}
        <nav>
          {pairs.map(([a, b], i) => (
            <a
              aria-current={display === a ? 'page' : undefined}
              href={'?pair=' + i}
              key={a}
            >
              {a} / {b.replace(' Variable', '')}
            </a>
          ))}
        </nav>
      </header>
      <p>МЕНЮ　 О НАС　 ГАЛЕРЕЯ　 БРОНЬ　 КОНТАКТЫ</p>
      <section>
        <div>
          <h1>
            Больше, чем
            <br />
            просто кофе.
          </h1>
          <h2>More than just coffee.</h2>
          <p>Атмосфера. Вкус. Культура.</p>
          <a href="/menu">Открыть меню</a>{' '}
          <a href="/reservations">Забронировать стол</a>
          {[
            ['Кофе. Культура. Атмосфера.', 'Coffee. Culture. Atmosphere.'],
            ['Наше меню', 'Our menu'],
            ['Атмосфера NOIR', 'NOIR atmosphere'],
            ['Забронируйте стол', 'Reserve a table'],
            ['Будем на связи', 'Get in touch'],
          ].map(([ru, en]) => (
            <div key={ru}>
              <h2>{ru}</h2>
              {en}
            </div>
          ))}
        </div>
        <aside>
          <img src={item.image} alt={item.name.en} />
          <p>{item.name.en}</p>
          {item.description.ru}
          <p>460 ₽ · пример цены</p>
          <label>
            Дата
            <input type="date" />
          </label>
          <label>
            Телефон
            <input type="tel" placeholder="+7" />
          </label>
        </aside>
      </section>
    </main>
  )
}
