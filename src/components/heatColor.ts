/** Points per move: 450 and 300 points in the original 200-move matches. */
const HIGH = 2.25
const LOW = 1.5
const TOP = 3
const BOTTOM = 0.5

export interface HeatColor {
  hue: 'coop' | 'defect' | 'none'
  /** Percentage of the hue mixed into the neutral field colour. */
  mix: number
  lightText: boolean
}

/**
 * Colour for a heatmap cell, from points per move so it means the same at any
 * match length. The bands keep the printed score at 4.5:1 contrast in both
 * themes: blues between 68 % and 82 % are skipped (neither dark nor light text
 * is readable there) and reds stop at 65 %.
 */
export function heatColor(score: number, rounds: number): HeatColor {
  const perMove = rounds > 0 ? score / rounds : 0
  if (perMove >= HIGH) {
    const t = Math.min(1, (perMove - HIGH) / (TOP - HIGH))
    const mix = 45 + t * 55
    return mix > 68
      ? { hue: 'coop', mix: Math.max(mix, 82), lightText: true }
      : { hue: 'coop', mix, lightText: false }
  }
  if (perMove <= LOW) {
    const t = Math.min(1, (LOW - perMove) / (LOW - BOTTOM))
    return { hue: 'defect', mix: 40 + t * 25, lightText: false }
  }
  return { hue: 'none', mix: 0, lightText: false }
}
