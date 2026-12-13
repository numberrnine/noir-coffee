import { useState } from 'react'
import { useLanguage } from '../features/i18n'
import PageMeta from '../components/ui/PageMeta'
import { categories, categoryLabels, menuItems } from '../data/menu'
const prices = {
  'black-velvet': 420,
  'pistachio-cloud': 460,
  'noir-tonic': 440,
  midnight: 450,
}
export default function Menu() {
  const { lang, t } = useLanguage(),
    ru = lang === 'ru'
  const [active, setActive] = useState('all')
  const items = menuItems.filter(
    (i) => active === 'all' || i.category === active,
  )
  return (
    <section className="catalog">
      <PageMeta title={t('nav.menu')} description={t('footer.disclaimer')} />
      <div className="banner">
        <div>
          <small>{t('nav.menu')}</small>
          <h1>
            {ru ? (
              <>
                Наше
                <br />
                меню
              </>
            ) : (
              <>
                Our
                <br />
                menu
              </>
            )}
          </h1>
        </div>
        <p>
          {ru ? (
            <>
              Завтраки
              <br />
              подаются до 15:00
            </>
          ) : (
            <>
              Breakfast
              <br />
              until 3 pm
            </>
          )}
        </p>
      </div>
      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={active === c}
            onClick={() => setActive(c)}
          >
            {categoryLabels[c][lang]}
          </button>
        ))}
      </div>
      {(active === 'all' || active === 'signature') && (
        <>
          <div className="drinks">
            {items
              .filter((i) => i.featured)
              .map((i) => (
                <article key={i.id}>
                  <img src={'/' + i.id + '.webp'} alt="" />
                  <small>Signature</small>
                  <h2>{i.name.en}</h2>
                  <p>{i.description[lang]}</p>
                  {prices[i.id]} ₽
                </article>
              ))}
          </div>
          <p className="note">
            {ru ? 'Цены приведены для примера.' : 'Illustrative prices only.'}
          </p>
        </>
      )}
      {categories
        .slice(1)
        .filter((c) => c !== 'signature' && (active === 'all' || active === c))
        .map((c) => (
          <section key={c} className="list">
            <h2>{categoryLabels[c][lang]}</h2>
            <div>
              {items
                .filter((i) => i.category === c)
                .map((i) => (
                  <article key={i.id}>
                    {i.name[lang]}
                    <p>{i.description[lang]}</p>
                  </article>
                ))}
            </div>
          </section>
        ))}
    </section>
  )
}
