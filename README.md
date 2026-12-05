# The Prisoner’s Dilemma and Axelrod’s tournament

[Leer en español](README.es.md) · [Live site](https://abel-gg.github.io/prisoners-dilemma/)

An interactive essay on the iterated prisoner’s dilemma and the computer tournament Robert Axelrod ran in 1980. It rebuilds the fifteen original programs, lets you replay the tournament with your own settings and checks the published conclusions against the simulation.

![First screen of the page](docs/screenshot-en.png)

## What it covers

- **The game.** The payoff matrix, why defection dominates a single round and why repetition changes that. You can play rounds against several of the original strategies.
- **The 1980 tournament.** Rules, setup and the published ranking, each figure with its source.
- **The fifteen programs.** Every entry with its rule, its published score and, for reconstructed ones, the assumptions behind the reconstruction.
- **Rerun the tournament.** Moves per match, repetitions, seed and entrants are all adjustable. The ranking, a heatmap of all matches and any single match move by move.
- **Why it won.** Axelrod’s four traits, tested live against the current simulation.
- **Evolution.** Axelrod’s ecological dynamics applied to the first tournament, as an explicit extension.
- **The second tournament** and **sources and notes on method**.

The page is available in Spanish and English, each language at its own URL with prerendered HTML, and in light and dark themes.

## A note on the results

The simulation does not reproduce the published ranking: with the 1980 settings Tit for Tat comes third, behind Stein and Rapoport and Grofman. The [Axelrod-Python](https://github.com/Axelrod-Python/Axelrod) library, implemented independently, finds the same. The original source code is lost, several entries had to be reconstructed from incomplete descriptions, and the top eight strategies score within about 30 points of each other. The page shows this difference instead of tuning the strategies to hide it.

## Running it

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev        # development server
npm test           # test suite
npm run build      # production build in dist/
npm run preview    # serve the build locally
npm run reproduce  # print the simulated 1980 ranking next to the published one
```

The build prerenders `/es/` and `/en/`, writes a root page that redirects to the visitor’s language, and generates `sitemap.xml`. When the site sits at the root of its domain it also writes `robots.txt`; under a sub-path crawlers ignore that file, so submit the sitemap through the search engine’s webmaster tools instead. Canonical and `hreflang` links need the public address of the site:

```bash
SITE_URL=https://example.org/prisoners-dilemma npm run build
```

Asset paths are relative, so `dist/` can be served from any static host, including under a sub-path such as GitHub Pages. Every push to `main` runs the tests, builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

## How it is built

Vite, React and TypeScript, with Vitest for tests. The code is split into three layers that do not depend on each other’s details:

| Folder | What it holds |
| --- | --- |
| `src/engine/` | Matches, the round-robin tournament, the ecological dynamics and a seeded random generator. Plain TypeScript, no React. |
| `src/strategies/` | One file per strategy, following Axelrod’s descriptions and the Axelrod-Python reconstructions. |
| `src/data/` | Published historical figures, each with its source. |
| `src/content/es`, `src/content/en` | Every piece of text on the page, in both languages. A test checks that both have the same keys. |
| `src/components/`, `src/sections/` | The interface. |
| `src/seo/`, `scripts/prerender.ts` | Per-language head tags and the static prerender. |

All randomness goes through a seeded generator, and each match’s seed depends only on the main seed, the repetition and the two strategies, so any result can be reproduced exactly.

## Sources

- Axelrod, R. (1980). Effective Choice in the Prisoner’s Dilemma. *Journal of Conflict Resolution*, 24(1), 3–25.
- Axelrod, R. (1980). More Effective Choice in the Prisoner’s Dilemma. *Journal of Conflict Resolution*, 24(3), 379–403.
- Axelrod, R. (1984). *The Evolution of Cooperation*. Basic Books.
- Dawkins, R. (1989). *The Selfish Gene*, 2nd ed., chapter 12.
- Rapoport, A., Seale, D. A., & Colman, A. M. (2015). Is Tit-for-Tat the Answer? *PLOS ONE*, 10(7), e0134128.
- The Axelrod project developers. [Axelrod-Python](https://github.com/Axelrod-Python/Axelrod).

## License

[MIT](LICENSE)
