# Britain in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xb1jaa/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xb1jaa/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Britain in Numbers** — the United Kingdom, measured. A static national statistics
site for the [make.fun best national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539):
population, the economy, work, health, education, energy and housing, every figure
real, every figure sourced, every figure dated.

## What it is

A working site in `app/` — plain static files, no build step, no network requests.
Open `app/index.html` in a desktop browser or on a phone and it works offline.

- **Overview** — six headline figures, a searchable index of 34 indicators, GDP and
  inflation charts, the latest official releases, and the country at a glance.
- **Economy** — GDP (£2,905bn in 2024), growth since 2019, CPI, Bank Rate (4.00%),
  public debt (£3,058.3bn, 95.8% of GDP) and trade in 2025.
- **People** — population 69.6 million, age structure, the four nations, births and
  deaths, fertility at a record low, and net migration down to 77,000.
- **Work** — employment 75.3%, unemployment 4.7%, pay growth, vacancies.
- **Health** — life expectancy 83.0 / 79.1 years, healthy life expectancy, the NHS
  waiting list (7.4 million pathways) and A&E performance.
- **Education** — half of working-age adults now hold a degree-level qualification.
- **Energy** — renewables supplied 50.4% of electricity in 2024, a record.
- **Housing** — average UK house price £273,000 (September 2026).
- **Regions** — the four nations and the English regions.
- **Sources** — every release behind every figure.

Every table sorts when you click its headings, and the home-page search filters
the indicator index live. Charts are hand-drawn SVG from the figures in `app/data.js`.

## Sources

Office for National Statistics, Bank of England, Department for Energy Security
and Net Zero, NHS England, Department for Education. Figures were checked against
the official releases in November 2026; the site was compiled on 28 November 2026.
It is an independent site, not affiliated with the ONS or any government department.

## Files

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the output
  directory and writes `dossier.json` with the vendored make.fun library.
- `app/` — the site: `index.html`, `style.css`, `main.js` (hash router),
  `data.js` (every figure), `views.js` (the pages), `charts.js` (SVG charts).
- `screenshots/` — real renders of the site (desktop overview, economy, people,
  and the overview on a phone).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `shots.json` — which views the screenshots show.

## Run it

```sh
# serve the site locally
python3 -m http.server 8080 --directory app
# then open http://localhost:8080

# build the hand-in output
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
