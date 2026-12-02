const LOW = 300
const HIGH = 450
const TOP = 600
const BOTTOM = 100

export interface HeatColor {
  hue: 'coop' | 'defect' | 'none'
  /** Percentage of the hue mixed into the neutral field colour. */
  mix: number
  lightText: boolean
}

/**
 * Colour for a heatmap cell. The bands are chosen so the score printed in the
 * cell keeps at least 4.5:1 contrast in both themes: blues between 68 % and 82 %
 * are skipped (neither dark nor light text is readable there) and reds stop at 65 %.
 */
export function heatColor(score: number): HeatColor {
  if (score >= HIGH) {
    const t = Math.min(1, (score - HIGH) / (TOP - HIGH))
    const mix = 45 + t * 55
    return mix > 68
      ? { hue: 'coop', mix: Math.max(mix, 82), lightText: true }
      : { hue: 'coop', mix, lightText: false }
  }
  if (score <= LOW) {
    const t = Math.min(1, (LOW - score) / (LOW - BOTTOM))
    return { hue: 'defect', mix: 40 + t * 25, lightText: false }
  }
  return { hue: 'none', mix: 0, lightText: false }
}
