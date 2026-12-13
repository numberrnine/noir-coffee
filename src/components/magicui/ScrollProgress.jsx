// Adapted from Magic UI's Scroll Progress (MIT). See THIRD_PARTY_NOTICES.md.
import { motion, useScroll } from 'motion/react'
import { createPortal } from 'react-dom'
import styles from './effects.module.css'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll({ trackContentSize: true })
  // Keep the line fixed during the route transition on <main>.
  return createPortal(
    <motion.div
      className={styles.progress}
      aria-hidden="true"
      data-magic-ui="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />,
    document.body,
  )
}
