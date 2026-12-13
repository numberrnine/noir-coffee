import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import SplitType from 'split-type'
import { ensureGsap } from './gsapSetup'
import { useLanguage } from '../i18n'

export const timing = { micro: 0.2, standard: 0.38, reveal: 0.74, hero: 1.35 }
export default function Editorial() {
  const { pathname } = useLocation()
  const { lang } = useLanguage()
  useLayoutEffect(() => {
    const { gsap } = ensureGsap()
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = document.querySelector('main')
      const hero = root.querySelector('.hero')
      if (hero) {
        const image = hero.querySelector('picture')
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from(image, { scale: 1.045, opacity: 0.55, duration: timing.hero })
          .from(
            hero.querySelector('small'),
            { autoAlpha: 0.28, y: 10, duration: timing.standard },
            0.05,
          )
          .from(
            hero.querySelectorAll('p,.choices a'),
            { opacity: 0.24, y: 15, stagger: 0.09, duration: timing.reveal },
            0.46,
          )
        if (matchMedia('(min-width: 961px) and (pointer:fine)').matches)
          gsap.to(image.querySelector('img'), {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
      } else
        gsap.from(root, {
          opacity: 0.65,
          y: 6,
          duration: timing.standard,
          ease: 'power2.out',
        })
      root
        .querySelectorAll('.split>div:first-child,.banner>div,.mosaic>div')
        .forEach((el) =>
          gsap.from(el, {
            y: 22,
            opacity: 0.88,
            duration: timing.reveal,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 97%', once: true },
          }),
        )
      root
        .querySelectorAll('.split>img,.mosaic button')
        .forEach((el) =>
          gsap.from(el, {
            clipPath: 'inset(0 0 24% 0)',
            duration: timing.reveal,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 98%', once: true },
          }),
        )
    })
    return () => media.revert()
  }, [pathname, lang])
  return null
}
// Explicit line breaks stay responsive, even during a font swap.
export function Line({ children }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const media = ensureGsap().gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const split = new SplitType(ref.current, { types: 'words', wordClass: 'verse-word' })
      const tween = ensureGsap().gsap.from(split.words, {
        opacity: 0.24,
        yPercent: 112,
        delay:
          ref.current.previousElementSibling?.nodeName === 'SPAN' ? 0.22 : 0.1,
        duration: timing.reveal,
        ease: 'power4.out',
      })
      return () => {
        tween.kill()
        split.revert()
      }
    })
    return () => media.revert()
  }, [children])
  return (
    <span className="verse" aria-hidden="true" ref={ref}>
      {children}
    </span>
  )
}
