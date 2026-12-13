// Magic UI Blur Fade (MIT), specialized for a keyed lightbox image.
import { motion, useReducedMotion } from 'motion/react'
import styles from './effects.module.css'

export default function BlurFade({ duration = 0.38, blur = '3px', ...image }) {
  const reduce = useReducedMotion()
  const variants = {
    hidden: { opacity: 0.35, filter: 'blur(' + blur + ')' },
    visible: { opacity: 1, filter: 'blur(0px)' },
  }
  return (
    <motion.img
      {...image}
      className={styles.photo}
      data-magic-ui="blur-fade"
      initial={reduce ? false : 'hidden'}
      animate="visible"
      variants={variants}
      transition={{ duration: reduce ? 0 : duration, ease: 'easeOut' }}
    />
  )
}
