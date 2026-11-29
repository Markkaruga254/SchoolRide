/** Coastal Editorial Trust design tokens — keep in sync with app/globals.css :root */
export const tokens = {
  bg: 'var(--bg)',
  ink: 'var(--ink)',
  card: 'var(--card)',
  mut: 'var(--mut)',
  line: 'var(--line)',
  teal: 'var(--teal)',
  on: 'var(--on)',
  yel: 'var(--yel)',
  nv: 'var(--nv)',
  nt: 'var(--nt)',
  surfaceTintTeal: 'var(--tint-teal)',
  surfaceTintYel: 'var(--tint-yel)',
  glassBg: 'var(--glass-bg)',
  glassBgStrong: 'var(--glass-bg-strong)',
  glassBorder: 'var(--glass-border)',
  cardShadow: 'var(--card-shadow)',
  cardShadowHover: 'var(--card-shadow-hover)',
} as const

export type TokenKey = keyof typeof tokens
