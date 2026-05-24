export const C = {
  cream:      '#F5F0E8',
  warm:       '#FDFAF5',
  ink:        '#1A1612',
  charcoal:   '#2D2926',
  sage:       '#7B9E87',
  sageLight:  '#B8D4C0',
  terra:      '#C9684B',
  terraLight: '#F0BFB0',
  gold:       '#D4A847',
  goldLight:  '#F2E4BC',
  muted:      '#9A9390',
  border:     '#E2DDD5',
  red:        '#D94F3D',
  redLight:   '#FDECEA',
} as const

export type ColorKey = keyof typeof C
