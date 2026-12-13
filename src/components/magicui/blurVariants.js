// Shared Magic UI Blur Fade states. Keep the first frame readable on slow devices.
export function blurVariants(blur = '3px', opacity = 0.35) {
  return {
    hidden: { opacity, filter: 'blur(' + blur + ')' },
    visible: { opacity: 1, filter: 'blur(0px)' },
  }
}
