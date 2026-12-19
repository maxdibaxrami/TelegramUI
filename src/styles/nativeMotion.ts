// Generated from motion-tokens.json. Durations are seconds for Motion.
export const nativeMotion = {
  ios: {
    navigation: {
      type: 'spring' as const,
      mass: 1,
      stiffness: 438.6491,
      damping: 41.8879,
    },
    selection: { type: 'spring' as const, duration: 0.4, bounce: 0 },
    release: {
      type: 'spring' as const,
      mass: 1,
      stiffness: 438.6491,
      damping: 35.6047,
    },
    tracking: {
      type: 'spring' as const,
      mass: 1,
      stiffness: 6168.5028,
      damping: 133.5177,
    },
    page: {
      type: 'tween' as const,
      duration: 0.45,
      ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
    },
    layer: {
      type: 'tween' as const,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
  android: {
    selection: {
      type: 'spring' as const,
      mass: 1,
      stiffness: 250,
      damping: 7.9057,
    },
    tab: {
      type: 'tween' as const,
      duration: 0.38,
      ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
    },
    page: {
      type: 'tween' as const,
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
    layer: {
      type: 'tween' as const,
      duration: 0.3,
      ease: [0.33, 1, 0.68, 1] as [number, number, number, number],
    },
  },
  menu: {
    type: 'tween' as const,
    duration: 0.15,
    ease: [0.2, 0, 0.2, 1] as [number, number, number, number],
  },
  press: {
    type: 'tween' as const,
    duration: 0.15,
    ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
  },
  reduced: { duration: 0 },
};
