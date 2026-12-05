# El dilema del prisionero y el torneo de Axelrod

[Read in English](README.md) · [Ver la página](https://abel-gg.github.io/prisoners-dilemma/)

Un ensayo interactivo sobre el dilema del prisionero repetido y el torneo por ordenador que Robert Axelrod organizó en 1980. Reconstruye los quince programas originales, permite volver a jugar el torneo con tus propios parámetros y contrasta las conclusiones publicadas con la simulación.

![Primera pantalla de la página](docs/screenshot-es.png)

## Qué contiene

- **El juego.** La matriz de pagos, por qué traicionar domina en una sola jugada y por qué la repetición lo cambia. Puedes jugar rondas contra varias de las estrategias originales.
- **El torneo de 1980.** Reglas, parámetros y la clasificación publicada, cada dato con su fuente.
- **Los quince programas.** Cada participante con su regla, su puntuación publicada y, en los reconstruidos, los supuestos de la reconstrucción.
- **Repetir el torneo.** Jugadas por duelo, repeticiones, semilla y participantes son ajustables. Clasificación, mapa de calor de todos los duelos y cualquier duelo jugada a jugada.
- **Por qué ganó.** Los cuatro rasgos de Axelrod, contrastados en vivo con la simulación.
- **Evolución.** La dinámica ecológica de Axelrod aplicada al primer torneo, presentada como extensión.
- **El segundo torneo** y **fuentes y notas de método**.

La página está en español y en inglés, cada idioma en su propia URL con HTML prerenderizado, y en tema claro y oscuro.

## Sobre los resultados

La simulación no reproduce la clasificación publicada: con los parámetros de 1980, Tit for Tat queda tercera, por detrás de Stein y Rapoport y de Grofman. La biblioteca [Axelrod-Python](https://github.com/Axelrod-Python/Axelrod), con una implementación independiente, obtiene lo mismo. El código original se perdió, varios participantes se reconstruyeron a partir de descripciones incompletas y las ocho primeras estrategias quedan a unos 30 puntos entre sí. La página muestra esa diferencia en lugar de ajustar las estrategias para ocultarla.

## Cómo ejecutarlo

Necesita Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev        # servidor de desarrollo
npm test           # tests
npm run build      # compilación en dist/
npm run preview    # sirve la compilación en local
npm run reproduce  # muestra la clasificación simulada de 1980 junto a la publicada
```

La compilación genera `/es/` y `/en/` ya renderizadas, una página raíz que redirige al idioma del visitante y `sitemap.xml`. Si el sitio está en la raíz de su dominio, también escribe `robots.txt`; en una subruta los buscadores no leen ese archivo, así que el sitemap hay que enviarlo desde sus herramientas para webmasters. Los enlaces canónicos y `hreflang` necesitan la dirección pública del sitio:

```bash
SITE_URL=https://example.org/prisoners-dilemma npm run build
```

Las rutas de los recursos son relativas, así que `dist/` se puede servir desde cualquier alojamiento estático, también en una subruta como la de GitHub Pages. Cada push a `main` pasa los tests, compila la página y la publica en GitHub Pages (`.github/workflows/deploy.yml`).

## Cómo está hecho

Vite, React y TypeScript, con Vitest para los tests. El código se divide en tres capas que no dependen de los detalles de las otras:

| Carpeta | Qué contiene |
| --- | --- |
| `src/engine/` | Partidas, el torneo todos contra todos, la dinámica ecológica y un generador aleatorio con semilla. TypeScript sin React. |
| `src/strategies/` | Un archivo por estrategia, según las descripciones de Axelrod y las reconstrucciones de Axelrod-Python. |
| `src/data/` | Cifras históricas publicadas, cada una con su fuente. |
| `src/content/es`, `src/content/en` | Todo el texto de la página en los dos idiomas. Un test comprueba que ambos tienen las mismas claves. |
| `src/components/`, `src/sections/` | La interfaz. |
| `src/seo/`, `scripts/prerender.ts` | Metadatos por idioma y prerenderizado estático. |

Todo el azar pasa por un generador con semilla, y la semilla de cada duelo depende solo de la semilla general, la repetición y las dos estrategias, así que cualquier resultado se puede reproducir exactamente.

## Fuentes

- Axelrod, R. (1980). Effective Choice in the Prisoner’s Dilemma. *Journal of Conflict Resolution*, 24(1), 3–25.
- Axelrod, R. (1980). More Effective Choice in the Prisoner’s Dilemma. *Journal of Conflict Resolution*, 24(3), 379–403.
- Axelrod, R. (1984). *The Evolution of Cooperation*. Basic Books.
- Dawkins, R. (1989). *The Selfish Gene*, 2.ª ed., capítulo 12.
- Rapoport, A., Seale, D. A. y Colman, A. M. (2015). Is Tit-for-Tat the Answer? *PLOS ONE*, 10(7), e0134128.
- The Axelrod project developers. [Axelrod-Python](https://github.com/Axelrod-Python/Axelrod).

## Licencia

[MIT](LICENSE)
