// Adapted from Magic UI (MIT). Single-pass highlights, with native link/button semantics.
import styles from './effects.module.css'

export function ShimmerButton({
  as: Tag = 'button',
  children,
  className,
  ...props
}) {
  return (
    <Tag
      {...props}
      className={[styles.shimmer, className].join(' ')}
      data-magic-ui="shimmer-button"
    >
      <span aria-hidden="true" className={styles.spark} />
      {children}
    </Tag>
  )
}

export function AnimatedShinyText({ children }) {
  return (
    <span className={styles.shiny} data-magic-ui="animated-shiny-text">
      {children}
    </span>
  )
}
