// Seconds for GSAP and Motion. CSS receives the same values, including portals.
export const timing = {
  micro: 0.2,
  standard: 0.36,
  reveal: 0.68,
  hero: 1.12,
  stagger: 0.075,
}
export const curve = [0.22, 1, 0.36, 1]
export const motionQuery = '(prefers-reduced-motion: no-preference)'

export function installMotionTokens() {
  const style = document.documentElement.style
  for (const [name, seconds] of Object.entries(timing)) {
    style.setProperty('--' + name, seconds + 's')
  }
  style.setProperty('--curve', 'cubic-bezier(' + curve.join(',') + ')')
}
