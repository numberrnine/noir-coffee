import { useEffect, useRef } from 'react'
import { useReveal } from '../../features/animations/useReveal.js'

const FALLBACK_VISIBLE_MS = 2000

export default function RevealText({
  as: Tag = 'p',
  children,
  className = '',
  type = 'lines',
  y,
  stagger,
  duration,
  delay,
  start,
  once,
  ...rest
}) {
  const revealRef = useReveal({ type, y, stagger, duration, delay, start, once })
  const localRef = useRef(null)

  const setRefs = (node) => {
    localRef.current = node
    revealRef.current = node
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      const el = localRef.current
      if (el && el.style.visibility === 'hidden') {
        el.style.visibility = 'visible'
      }
    }, FALLBACK_VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Tag ref={setRefs} className={className} style={{ visibility: 'hidden' }} {...rest}>
      {children}
    </Tag>
  )
}
