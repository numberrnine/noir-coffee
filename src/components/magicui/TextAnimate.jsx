// Magic UI Text Animate, blurInUp by word. SplitType preserves NOIR's line breaks.
import { useLayoutEffect, useRef } from 'react'
import SplitType from 'split-type'
import { ensureGsap } from '../../features/animations/gsapSetup'
import { motionQuery, timing } from '../../features/animations/timing'
import { blurVariants } from './blurVariants'

export function TextAnimate({ children, delay = 0 }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const { gsap } = ensureGsap()
    const media = gsap.matchMedia()
    media.add(motionQuery, () => {
      const split = new SplitType(ref.current, {
        types: 'words',
        wordClass: 'verse-word',
      })
      const blur = matchMedia('(max-width: 767px)').matches ? '1px' : '3px'
      const { hidden, visible } = blurVariants(blur, 0.38)
      gsap.fromTo(
        split.words,
        { ...hidden, yPercent: 42 },
        {
          ...visible,
          yPercent: 0,
          delay,
          stagger: timing.stagger,
          duration: timing.hero - 0.25,
          ease: 'power4.out',
          clearProps: 'filter,transform,opacity',
        },
      )
      return () => split.revert()
    })
    return () => media.revert()
  }, [children, delay])

  return (
    <span
      className="verse"
      data-magic-ui="text-animate"
      aria-hidden="true"
      ref={ref}
    >
      {children}
    </span>
  )
}
