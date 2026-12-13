// Magic UI Blur Fade (MIT), specialized for a keyed lightbox image.
import { motion, useReducedMotion } from 'motion/react'
import { blurVariants } from './blurVariants'
import { timing, curve } from '../../features/animations/timing'
import styles from './effects.module.css'

export default function BlurFade({ duration = timing.standard, blur = '3px', ...image }) {
  const reduce = useReducedMotion()
  const variants = blurVariants(blur)
  return (
    <motion.img
      {...image}
      className={styles.photo}
      data-magic-ui="blur-fade"
      initial={reduce ? false : 'hidden'}
      animate="visible"
      variants={variants}
      transition={{ duration: reduce ? 0 : duration, ease: curve }}
    />
  )
}
