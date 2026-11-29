/** Design tokens — keep in sync with globals.css :root */
export const tokens = {
  bg:   'var(--bg)',
  ink:  'var(--ink)',
  card: 'var(--card)',
  mut:  'var(--mut)',
  line: 'var(--line)',
  teal: 'var(--teal)',
  on:   'var(--on)',
  yel:  'var(--yel)',
  nv:   'var(--nv)',
  nt:   'var(--nt)',
} as const

export type TokenKey = keyof typeof tokens
