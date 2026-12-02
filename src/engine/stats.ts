/**
 * Complementary error function, Abramowitz & Stegun approximation 7.1.26
 * (absolute error < 1.5e-7), enough to compare against a 0.05 threshold.
 */
function erfc(x: number): number {
  const z = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * z)
  const poly =
    t *
    (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))))
  const result = poly * Math.exp(-z * z)
  return x >= 0 ? result : 2 - result
}

/**
 * p-value of the chi-squared goodness-of-fit test against a 50/50 split of
 * cooperations and defections (1 degree of freedom), as used by Graaskamp and
 * by Stein & Rapoport to detect a random opponent.
 */
export function chiSquarePValue(cooperations: number, defections: number): number {
  const n = cooperations + defections
  if (n === 0) return 1
  const chi2 = (cooperations - defections) ** 2 / n
  return erfc(Math.sqrt(chi2 / 2))
}
