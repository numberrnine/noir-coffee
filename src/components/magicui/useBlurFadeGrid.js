import { useLayoutEffect } from 'react'
import { blurVariants } from './blurVariants'
import { curve, motionQuery, timing } from '../../features/animations/timing'

// One observer per grid, one pass per card. Preserve readable content without JS effects.
export function useBlurFadeGrid(grid, category) {
  useLayoutEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return
    const preference = matchMedia(motionQuery)
    const running = new Set()
    const pending = new Set(grid.current.children)
    const easing = 'cubic-bezier(' + curve.join(',') + ')'
    function play(element, frames, delay) {
      const animation = element.animate(frames, {
        delay: delay * 1000,
        duration: timing.reveal * 1000,
        easing,
        fill: 'backwards',
      })
      running.add(animation)
      animation.onfinish = () => running.delete(animation)
    }
    const observer = new IntersectionObserver((entries) => {
      if (!preference.matches) return
      let order = 0
      for (const entry of entries) {
        const card = entry.target
        if (!entry.isIntersecting || !pending.delete(card)) continue
        observer.unobserve(card)
        const delay = (order++ % 4) * timing.stagger
        const { hidden, visible } = blurVariants('2px', 0.55)
        play(
          card,
          [
            { ...hidden, transform: 'translateY(12px)' },
            { ...visible, transform: 'none' },
          ],
          delay,
        )
        for (const label of card.querySelectorAll('h2, p, span')) {
          play(
            label,
            [{ opacity: 0.4 }, { opacity: 1 }],
            delay + timing.stagger,
          )
        }
      }
    })
    function stop() {
      observer.disconnect()
      for (const animation of running) animation.cancel()
      running.clear()
    }
    function sync() {
      stop()
      if (preference.matches) pending.forEach((card) => observer.observe(card))
    }
    sync()
    preference.addEventListener('change', sync)
    return () => {
      preference.removeEventListener('change', sync)
      pending.clear()
      stop()
    }
  }, [grid, category])
}
