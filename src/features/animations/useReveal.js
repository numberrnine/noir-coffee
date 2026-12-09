import { useEffect, useRef } from 'react'
import SplitType from 'split-type'
import { ensureGsap, prefersReducedMotion } from './gsapSetup.js'

const FONTS_TIMEOUT_MS = 1500

function withFontsReady(cb) {
  if (typeof document === 'undefined' || !document.fonts || !document.fonts.ready) {
    cb()
    return () => {}
  }
  let done = false
  const run = () => {
    if (done) return
    done = true
    cb()
  }
  const timer = setTimeout(run, FONTS_TIMEOUT_MS)
  document.fonts.ready.then(run).catch(run)
  return () => {
    done = true
    clearTimeout(timer)
  }
}

export function useReveal({
  type = 'lines',
  y = 28,
  stagger = 0.08,
  duration = 0.9,
  delay = 0,
  start = 'top 80%',
  once = true,
} = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const makeVisible = () => {
      if (ref.current) ref.current.style.visibility = 'visible'
    }

    if (prefersReducedMotion()) {
      makeVisible()
      return
    }

    let split
    let tl
    let cancelled = false

    const cleanupAnimation = () => {
      try {
        if (tl) {
          if (tl.scrollTrigger) tl.scrollTrigger.kill()
          tl.kill()
        }
      } catch {
        /* noop */
      }
      tl = undefined
      try {
        if (split) split.revert()
      } catch {
        /* noop */
      }
      split = undefined
    }

    const run = () => {
      if (cancelled || !ref.current) return
      try {
        const { gsap, ScrollTrigger } = ensureGsap()
        if (!gsap || !ScrollTrigger) throw new Error('GSAP not available')

        split = new SplitType(ref.current, { types: type })
        const targets = split[type] || []

        gsap.set(ref.current, { visibility: 'visible' })
        gsap.set(targets, { y, opacity: 0 })

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start,
            once,
          },
          delay,
        })

        tl.to(targets, {
          y: 0,
          opacity: 1,
          duration,
          stagger,
          ease: 'power3.out',
        })
      } catch {
        makeVisible()
        cleanupAnimation()
      }
    }

    const cancelFonts = withFontsReady(run)

    return () => {
      cancelled = true
      try {
        cancelFonts()
      } catch {
        /* noop */
      }
      cleanupAnimation()
      makeVisible()
    }
  }, [type, y, stagger, duration, delay, start, once])

  return ref
}
