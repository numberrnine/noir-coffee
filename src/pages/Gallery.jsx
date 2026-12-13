import { useRef, useState } from 'react'
import PageMeta from '../components/ui/PageMeta'
import { useLanguage } from '../features/i18n'
const photos = [
  ['room', 'Зал кофейни', 'Coffee shop interior'],
  ['machine', 'Кофемашина', 'Espresso machine'],
  ['table', 'Столик', 'Cafe table'],
  ['hero', 'Капучино', 'Cappuccino'],
  ['beans', 'Кофейные зёрна', 'Coffee beans'],
]
export default function Gallery() {
  const { t, lang } = useLanguage(),
    ru = lang === 'ru'
  const viewer = useRef(null),
    touch = useRef(null)
  const [index, setIndex] = useState(0)
  const next = (d) => setIndex((i) => (i + d + photos.length) % photos.length)
  const current = photos[index]
  return (
    <>
      <section className="mosaic">
        <PageMeta
          title={t('nav.gallery')}
          description={t('footer.disclaimer')}
        />
        <div>
          <small>{t('nav.gallery')}</small>
          <h1>
            {ru ? 'Атмосфера' : 'Inside'}
            <br />
            NOIR
          </h1>
        </div>
        {photos.map(([file, r, e], i) => (
          <button
            key={file}
            onClick={() => {
              setIndex(i)
              viewer.current.showModal()
            }}
          >
            <img
              loading={i > 2 ? 'lazy' : 'eager'}
              src={'/' + file + '.webp'}
              alt={ru ? r : e}
            />
          </button>
        ))}
      </section>
      <dialog
        className="viewer"
        ref={viewer}
        aria-label={t('nav.gallery')}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') next(-1)
          if (e.key === 'ArrowRight') next(1)
        }}
      >
        <button
          aria-label={t('common.close')}
          onClick={() => viewer.current.close()}
        >
          ×
        </button>
        <img
          key={index}
          src={'/' + current[0] + '.webp'}
          alt={current[ru ? 1 : 2]}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current
            if (Math.abs(dx) > 55) next(dx < 0 ? 1 : -1)
          }}
        />
        <div>
          <button
            aria-label={ru ? 'Назад' : 'Previous'}
            onClick={() => next(-1)}
          >
            ←
          </button>
          <span aria-live="polite">
            {index + 1} / {photos.length} · {current[ru ? 1 : 2]}
          </span>
          <button aria-label={ru ? 'Далее' : 'Next'} onClick={() => next(1)}>
            →
          </button>
        </div>
      </dialog>
    </>
  )
}
