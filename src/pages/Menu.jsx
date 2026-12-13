import { lazy, Suspense, useState } from 'react'
import { useLanguage } from '../features/i18n'
import PageMeta from '../components/ui/PageMeta'
import { categories, categoryLabels, menuItems } from '../data/menu'
import { useLayoutEffect, useRef } from 'react'
import { ensureGsap } from '../features/animations/gsapSetup'
import { timing } from '../features/animations/Editorial'
import styles from './Collection.module.css'
const ScrollProgress = lazy(() => import('../components/magicui/ScrollProgress'))

export default function Menu() {
  const { lang, t } = useLanguage(),
    ru = lang === 'ru'
  const [active, setActive] = useState('all')
  const grid = useRef(null)
  useLayoutEffect(() => {
    const { gsap } = ensureGsap()
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const rows = [...grid.current.children]
      rows.forEach((card, i) => {
        gsap.from(card, {
          y: 16,
          opacity: 0.82,
          duration: timing.reveal,
          delay: (i % 4) * 0.055,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 99%', once: true },
        })
      })
    })
    return () => media.revert()
  }, [active])
  const items = menuItems
    .filter((i) => active === 'all' || i.category === active)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
  return (
    <section className="catalog">
      <Suspense fallback={null}>
        <ScrollProgress />
      </Suspense>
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
      <div ref={grid} className={styles.grid} key={active}>
        {items.map((i, n) => (
          <article key={i.id}>
            <div className={styles.frame}>
              <img
                width="544"
                height="680"
                loading={n < 4 ? 'eager' : 'lazy'}
                src={i.image}
                srcSet={i.thumb + ' 288w, ' + i.image + ' 544w'}
                sizes="(max-width:700px) 44vw,(max-width:1000px) 30vw,22vw"
                alt={i.alt[lang]}
              />
            </div>
            {i.featured && <small>Signature</small>}
            <h2>{i.featured ? i.name.en : i.name[lang]}</h2>
            {i.featured && ru && <span>{i.name.ru.split(' — ')[1]}</span>}
            <p>{i.description[lang]}</p>
            {i.price !== '···' && <span>{i.price}</span>}
          </article>
        ))}
      </div>
    </section>
  )
}
