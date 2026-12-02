/**
 * Función de error complementaria. Aproximación 7.1.26 de Abramowitz y Stegun
 * (error absoluto < 1,5·10⁻⁷), suficiente para comparar con un umbral de 0,05.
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
 * p-valor de la prueba chi-cuadrado de bondad de ajuste a un reparto 50/50
 * entre cooperaciones y traiciones (1 grado de libertad), como hacen
 * Graaskamp y Stein y Rapoport para detectar un rival aleatorio.
 */
export function chiSquarePValue(cooperations: number, defections: number): number {
  const n = cooperations + defections
  if (n === 0) return 1
  const chi2 = (cooperations - defections) ** 2 / n
  return erfc(Math.sqrt(chi2 / 2))
}
