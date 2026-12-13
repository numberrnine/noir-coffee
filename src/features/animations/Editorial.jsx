import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { timing, motionQuery } from './timing'
import { blurVariants } from '../../components/magicui/blurVariants'
import { ensureGsap } from './gsapSetup'
import { useLanguage } from '../i18n'

export default function Editorial() {
  const { pathname } = useLocation()
  const { lang } = useLanguage()
  const previous = useRef({})
  useLayoutEffect(() => {
    const { gsap } = ensureGsap()
    const media = gsap.matchMedia()
    media.add(motionQuery, () => {
      const root = document.querySelector('main')
      const hero = root.querySelector('.hero')
      const langOnly =
        previous.current.pathname === pathname && previous.current.lang !== lang
      previous.current = { pathname, lang }
      if (langOnly) {
        gsap.from(root, {
          opacity: 0.78,
          duration: timing.micro,
          clearProps: 'opacity',
        })
      }
      if (hero) {
        const image = hero.querySelector('picture')
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        if (!langOnly)
          tl.from(image, { scale: 1.045, opacity: 0.55, duration: timing.hero })
            .from(
              hero.querySelector('small'),
              { autoAlpha: 0.28, y: 10, duration: timing.standard },
              0.05,
            )
            .from(
              hero.querySelector('p'),
              {
                ...blurVariants('2px', 0.55).hidden,
                y: 9,
                duration: timing.reveal,
                clearProps: 'filter,opacity,transform',
              },
              0.32,
            )
            .from(
              hero.querySelectorAll('.choices a'),
              {
                opacity: 0.24,
                y: 15,
                stagger: timing.stagger,
                duration: timing.reveal,
              },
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
      } else if (!langOnly)
        gsap.from(root, {
          opacity: 0.65,
          y: 6,
          duration: timing.standard,
          ease: 'power2.out',
        })
      if (langOnly) return
      const form = root.querySelector('.reserve form')
      if (form) {
        gsap.from(form.children, {
          y: 10,
          opacity: 0.58,
          stagger: timing.stagger,
          duration: timing.reveal,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        })
      }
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
      root.querySelectorAll('.split>img,.mosaic button').forEach((el) =>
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
