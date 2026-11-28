// Britain in Numbers — the pages.
// Each route renders one page of the site from the figures in data.js.
// Charts come from charts.js; every figure is shown with its source and date.

import {
  SITE, SOURCES, HEADLINES, GDP_GROWTH, CPI_ANNUAL, CPI_MONTHLY, ECONOMY,
  POPULATION, NATIONS, AGE_STRUCTURE, BIRTHS_DEATHS, MIGRATION, PROJECTIONS,
  REGIONS, WORK, UNEMPLOYMENT_TREND, WORK_PREVIOUS, HEALTH, LIFE_BY_NATION,
  LIFE_EXTREMES, NHS, EDUCATION, ENERGY, ENERGY_MIX, HOUSING, HOUSE_BY_TYPE,
  RELEASES, INDICATORS,
} from './data.js';
import { barChart, lineChart, hbarChart, peopleBars } from './charts.js';

const fmt = (n) => n.toLocaleString('en-GB');

function card(label, value, detail, source) {
  return `<div class="card">
    <div class="card-label">${label}</div>
    <div class="card-value">${value}</div>
    <div class="card-detail">${detail}</div>
    <div class="card-source">Source: ${source}</div>
  </div>`;
}

function pageHead(title, intro) {
  return `<div class="page-head"><h1>${title}</h1><p class="lede">${intro}</p></div>`;
}

function figure(title, caption, svgNode) {
  return `<figure class="chart-box">
    <figcaption><strong>${title}</strong><span>${caption}</span></figcaption>
    ${svgNode.outerHTML}
  </figure>`;
}

function sourceNote(text) {
  return `<p class="source-note">Source: ${text}</p>`;
}

// A table whose columns sort when clicked. rows: array of arrays of
// { t: text shown, v: value used for sorting }.
function sortableTable(headers, rows, id) {
  const head = headers.map((h, i) => `<th data-sort="${i}" scope="col">${h}<span class="sort-arrow" aria-hidden="true"></span></th>`).join('');
  const body = rows.map((r) => `<tr>${r.map((c) => `<td data-v="${c.v}">${c.t}</td>`).join('')}</tr>`).join('');
  return `<div class="table-wrap"><table class="data-table" data-sortable id="${id}">
    <thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
    <p class="table-hint">Click a column heading to sort the table.</p></div>`;
}

function callout(text) {
  return `<aside class="callout">${text}</aside>`;
}

// ---- Home ----------------------------------------------------------------
export function home() {
  const cards = HEADLINES.map((h) => card(h.label, h.value, h.detail, h.source)).join('');
  const releases = RELEASES.map((r) => `<li><span class="release-date">${r.date}</span><span class="release-text">${r.text}</span><span class="release-source">${r.source}</span></li>`).join('');
  const index = INDICATORS.map((d) => `<li class="index-item" data-name="${d.name.toLowerCase()} ${d.value.toLowerCase()}">
      <a href="${d.route}"><span class="index-name">${d.name}</span>
      <span class="index-value">${d.value}</span>
      <span class="index-when">${d.when}</span></a></li>`).join('');

  return `
  <section class="hero">
    <p class="kicker">United Kingdom · ${SITE.compiled}</p>
    <h1>Britain in Numbers</h1>
    <p class="lede">The United Kingdom, measured. Population, the economy, work, health,
    education, energy and housing — every figure real, every figure sourced,
    every figure dated. No estimates of our own, no guesses.</p>
  </section>

  <section aria-label="Headline figures">
    <div class="card-grid home-grid">${cards}</div>
  </section>

  <section class="search-block">
    <label for="indicator-search">Find a figure</label>
    <input id="indicator-search" type="search" placeholder="Try “inflation”, “house price”, “migration”…"
      autocomplete="off" aria-describedby="search-count">
    <p id="search-count" class="search-count" aria-live="polite"></p>
    <ul class="index-list" id="indicator-index">${index}</ul>
  </section>

  <section class="chart-pair">
    ${figure('The economy since the pandemic', 'Real GDP growth, % a year. ONS, Blue Book 2026.', barChart(GDP_GROWTH, { label: 'Annual real GDP growth, percent' }))}
    ${figure('Prices: inflation month by month', 'CPI, 12-month rate, %. The dashed line is the Bank of England’s 2% target. ONS.', lineChart(CPI_MONTHLY, { label: 'Monthly CPI inflation, percent', target: 2 }))}
  </section>

  <section>
    <h2>Latest releases</h2>
    <ul class="releases">${releases}</ul>
  </section>

  <section>
    <h2>The country at a glance</h2>
    ${sortableTable(
      ['Indicator', 'Figure', 'As of', 'Source'],
      [
        [{ t: 'Population', v: 'population' }, { t: '69.6 million', v: 69.6 }, { t: 'Year to June 2026', v: '2026' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'GDP', v: 'gdp' }, { t: '£2,905 billion', v: 2905 }, { t: '2024', v: '2024' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Inflation (CPI)', v: 'cpi' }, { t: '3.6%', v: 3.6 }, { t: 'October 2026', v: '2026' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Unemployment', v: 'unemployment' }, { t: '4.7%', v: 4.7 }, { t: 'June to August 2026', v: '2026' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Bank Rate', v: 'bank rate' }, { t: '4.00%', v: 4.0 }, { t: '5 November 2026', v: '2026' }, { t: 'Bank of England', v: 'boe' }],
        [{ t: 'Public debt', v: 'debt' }, { t: '95.8% of GDP', v: 95.8 }, { t: 'October 2026', v: '2026' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Life expectancy (women / men)', v: 'life' }, { t: '83.0 / 79.1 years', v: 83.0 }, { t: '2022 to 2024', v: '2024' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Average house price', v: 'house' }, { t: '£273,000', v: 273000 }, { t: 'September 2026', v: '2026' }, { t: 'ONS / UK HPI', v: 'ons' }],
      ],
      'glance-table',
    )}
    ${sourceNote('Office for National Statistics, Bank of England. See the Sources page for every release.')}
  </section>`;
}

// ---- Economy --------------------------------------------------------------
export function economy() {
  return `
  ${pageHead('The economy', 'How much the country produces, what things cost, what the state owes, and what it sells to the world.')}
  <div class="card-grid four">
    ${card('GDP', ECONOMY.gdpCurrent, 'Current prices, 2024', 'ONS, Blue Book 2026')}
    ${card('GDP per head', ECONOMY.gdpPerHead, '2024', 'ONS, Blue Book 2026')}
    ${card('Real growth', ECONOMY.gdpGrowth2025, '2025, on 2024', 'ONS')}
    ${card('Services share of output', ECONOMY.servicesShareGva, 'Share of gross value added, 2024', 'ONS, Blue Book 2026')}
  </div>

  <section class="chart-pair">
    ${figure('Growth, year by year', 'Real GDP, % change on the previous year. ONS, Blue Book 2026.', barChart(GDP_GROWTH, { label: 'Annual real GDP growth, percent' }))}
    ${figure('Inflation, year by year', 'CPI, annual average rate, %. ONS.', barChart(CPI_ANNUAL, { label: 'Annual CPI inflation, percent' }))}
  </section>
  ${callout('2020 saw the deepest annual fall in output on record as the pandemic shut the economy; 2021 saw the fastest rebound since the Second World War. Growth has run at about 1% a year since 2023.')}

  <section>
    <h2>Prices and interest rates</h2>
    <div class="card-grid four">
      ${card('CPI inflation', ECONOMY.cpiLatest, '12 months to October 2026', 'ONS')}
      ${card('CPIH inflation', ECONOMY.cpihLatest, '12 months to October 2026', 'ONS')}
      ${card('Bank Rate', ECONOMY.bankRate, `Raised 5 November 2026, vote ${ECONOMY.bankRateVote}`, 'Bank of England')}
      ${card('Real household income per head', ECONOMY.rhdiPerHead2024, 'Real disposable income, 2024', 'ONS, Blue Book 2025')}
    </div>
    <p>The Bank of England’s target is CPI inflation of 2%. CPI was 3.6% in the 12 months to
    October 2026, down from 3.8% in September. The Monetary Policy Committee raised Bank Rate
    to 4.00% on 5 November 2026, its first rise in more than three years.</p>
  </section>

  <section>
    <h2>The public finances</h2>
    <div class="card-grid four">
      ${card('Public sector net debt', ECONOMY.debt, `${ECONOMY.debtShareGdp} of GDP, end of October 2026`, 'ONS')}
      ${card('Borrowing in October 2026', ECONOMY.borrowingOct2026, '£0.8bn more than October 2025', 'ONS')}
      ${card('Borrowing, April to October 2026–27', ECONOMY.borrowingYearToDate, '£7.3bn less than the same period last year', 'ONS')}
      ${card('Debt interest, October 2026', ECONOMY.debtInterestOct2026, 'Highest October figure since records began in 1997', 'ONS')}
    </div>
    <p>Net debt passed £3 trillion for the first time in September 2026 and stood at 95.8% of GDP
    at the end of October 2026 — a level last seen in the early 1960s.</p>
  </section>

  <section>
    <h2>Trade with the world</h2>
    ${sortableTable(
      ['Measure', 'Figure', 'Year', 'Source'],
      [
        [{ t: 'Exports of goods and services', v: 'exports' }, { t: ECONOMY.exports2025, v: 910 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Imports of goods and services', v: 'imports' }, { t: ECONOMY.imports2025, v: 929 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Overall trade deficit', v: 'deficit' }, { t: ECONOMY.tradeDeficit2025, v: 18 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Trade in goods deficit', v: 'goods' }, { t: ECONOMY.goodsDeficit2025, v: 213 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Trade in services surplus', v: 'services' }, { t: ECONOMY.servicesSurplus2025, v: 195 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Trade deficit with the EU', v: 'eu' }, { t: ECONOMY.euDeficit2025, v: 96 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Trade surplus with non-EU countries', v: 'noneu' }, { t: ECONOMY.nonEuSurplus2025, v: 57 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Current account deficit', v: 'current' }, { t: `${ECONOMY.currentAccount2025} (${ECONOMY.currentAccountShare} of GDP)`, v: 70 }, { t: '2025', v: '2025' }, { t: 'ONS', v: 'ons' }],
      ],
      'trade-table',
    )}
    <p>Trade figures exclude precious metals unless stated. The EU took 41% of UK exports and
    supplied 49% of imports in 2025.</p>
    ${sourceNote('ONS, UK trade bulletin and UK Balance of Payments (The Pink Book) 2026; House of Commons Library research briefing SN02815.')}
  </section>`;
}

// ---- People ---------------------------------------------------------------
export function people() {
  const nationRows = NATIONS.map((n) => [
    { t: n.nation, v: n.nation },
    { t: fmt(n.population), v: n.population },
    { t: n.share, v: parseFloat(n.share) },
    { t: n.housePrice, v: n.housePrice === '—' ? 0 : parseInt(n.housePrice.replace(/[^0-9]/g, ''), 10) },
    { t: `${n.lifeF.toFixed(1)} years`, v: n.lifeF },
    { t: `${n.lifeM.toFixed(1)} years`, v: n.lifeM },
  ]);
  return `
  ${pageHead('People', 'How many of us there are, how old we are, where we are born and where we move.')}
  <div class="card-grid four">
    ${card('Population', POPULATION.latest, POPULATION.latestDetail, 'ONS')}
    ${card('Population at mid-2025', POPULATION.mid2025, POPULATION.mid2025Detail, 'ONS')}
    ${card('Births, year to mid-2025', POPULATION.birthsYearToMid2025, 'Deaths in the same year: 647,500', 'ONS')}
    ${card('Net migration', MIGRATION.netYeJun2026, 'Year to June 2026, provisional', 'ONS')}
  </div>

  <section class="chart-pair">
    ${figure('The population is still growing — slowly', 'UK population, millions, mid-year estimates and 2024-based projections. ONS.', barChart(PROJECTIONS.map((p) => ({ label: p.label.replace('Mid-', ''), value: parseFloat(p.population) })), { unit: 'm', decimals: 1, label: 'UK population, millions' }))}
    ${figure('How old we are', 'UK population by broad age group, mid-2024 — 12.45 million aged 0–15, 43.60 million aged 16–64, 13.20 million aged 65 and over. ONS.', hbarChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: parseFloat(a.share) })), { label: 'Population by age group' }))}
  </section>
  ${callout('In the year to mid-2025 there were 652,400 births and 647,500 deaths — natural change of just 4,900. Almost all growth came from net migration of 222,900. Deaths are projected to exceed births from mid-2026 onwards.')}

  <section>
    <h2>The four nations</h2>
    ${sortableTable(
      ['Nation', 'Population, mid-2024', 'Share of UK', 'Average house price, Sep 2026', 'Life expectancy, women', 'Life expectancy, men'],
      nationRows,
      'nations-table',
    )}
    ${sourceNote('ONS, mid-year population estimates mid-2024; ONS National life tables 2022 to 2024; UK House Price Index, September 2026.')}
  </section>

  <section>
    <h2>Births and deaths</h2>
    <div class="card-grid four">
      ${card('Live births, England and Wales', BIRTHS_DEATHS.birthsEnglandWales2024, '2024, first rise since 2021', 'ONS')}
      ${card('Deaths registered, England and Wales', BIRTHS_DEATHS.deathsEnglandWales2024, '2024', 'ONS')}
      ${card('Total fertility rate', `${BIRTHS_DEATHS.tfrEnglandWales2024} children per woman`, BIRTHS_DEATHS.tfrNote, 'ONS')}
      ${card('Live births, Scotland', BIRTHS_DEATHS.birthsScotland2024, `Fertility rate ${BIRTHS_DEATHS.tfrScotland2024} — ${BIRTHS_DEATHS.tfrScotlandNote}`, 'National Records of Scotland / ONS')}
    </div>
    <p>The average age of mothers in England and Wales was ${BIRTHS_DEATHS.mothersMeanAge} in 2024.
    A fertility rate of 2.1 children per woman is needed for a population to replace itself
    without migration; the rate has been below that since 1972.</p>
  </section>

  <section>
    <h2>Migration</h2>
    <div class="card-grid four">
      ${card('Long-term immigration', MIGRATION.inYeJun2026, 'Year to June 2026, provisional', 'ONS')}
      ${card('Long-term emigration', MIGRATION.outYeJun2026, 'Year to June 2026, provisional', 'ONS')}
      ${card('Net migration', MIGRATION.netYeJun2026, MIGRATION.note, 'ONS')}
      ${card('Net migration a year earlier', MIGRATION.netYeJun2025, 'Year to June 2025, updated', 'ONS')}
    </div>
    <p>Net migration more than halved in a year. Non-EU nationals still added to the population
    (${MIGRATION.nonEuNet}), while more EU nationals (${MIGRATION.euNet}) and British nationals
    (${MIGRATION.britishNet}) left than arrived. Of the arrivals, ${MIGRATION.studyArrivals} came
    to study, ${MIGRATION.workArrivals} to work and ${MIGRATION.asylumArrivals} for
    asylum-related reasons.</p>
    ${sourceNote('ONS, Long-term international migration, provisional: year ending June 2026 (26 November 2026); ONS population estimates mid-2025 (1 October 2026); ONS National population projections, 2024-based.')}
  </section>`;
}

// ---- Work -----------------------------------------------------------------
export function work() {
  return `
  ${pageHead('Work', 'Who is in work, who is looking, what pay is doing, and where the jobs are.')}
  <div class="card-grid four">
    ${card('Employment rate', WORK.employmentRate, 'Aged 16 to 64, June to August 2026', 'ONS')}
    ${card('Unemployment rate', WORK.unemploymentRate, 'Aged 16 and over, June to August 2026', 'ONS')}
    ${card('Economic inactivity', WORK.inactivityRate, 'Aged 16 to 64, June to August 2026', 'ONS')}
    ${card('Vacancies', WORK.vacancies, 'June to August 2026', 'ONS')}
  </div>

  <section class="chart-pair">
    ${figure('Unemployment, quarter by quarter', 'Unemployment rate, %, three months ending in the month shown. ONS, Labour Force Survey.', barChart(UNEMPLOYMENT_TREND, { label: 'Unemployment rate, percent' }))}
    ${figure('Pay growth is cooling', 'Annual growth in regular pay (excluding bonuses), %, three months ending in the month shown. ONS.', barChart(
      [
        { label: 'Aug–Oct 25', value: 4.6 },
        { label: 'Oct–Dec 25', value: 4.1 },
        { label: 'Nov 25–Jan 26', value: 3.8 },
        { label: 'Jun–Aug 26', value: 3.7 },
      ],
      { label: 'Regular pay growth, percent' },
    ))}
  </section>
  ${callout('Unemployment reached 5.2% at the turn of 2025–26 — its highest in almost five years — before easing to 4.7% by the summer of 2026.')}

  <section>
    <h2>The latest quarter in full</h2>
    ${sortableTable(
      ['Measure', 'Figure', 'Period', 'Source'],
      [
        [{ t: 'Employment rate (16–64)', v: 'employment' }, { t: WORK_PREVIOUS.employmentRate, v: 74.9 }, { t: WORK_PREVIOUS.period, v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Unemployment rate (16+)', v: 'unemployment' }, { t: WORK_PREVIOUS.unemploymentRate, v: 5.1 }, { t: WORK_PREVIOUS.period, v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'People unemployed', v: 'unemployed' }, { t: WORK_PREVIOUS.unemployed, v: 1832000 }, { t: WORK_PREVIOUS.period, v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Regular pay growth', v: 'regular' }, { t: `${WORK_PREVIOUS.regularPayGrowth} a year`, v: 4.6 }, { t: WORK_PREVIOUS.period, v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Total pay growth', v: 'total' }, { t: `${WORK_PREVIOUS.totalPayGrowth} a year`, v: 4.8 }, { t: WORK_PREVIOUS.period, v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Real regular pay growth', v: 'real' }, { t: `${WORK_PREVIOUS.realRegularPayGrowth} a year`, v: 0.9 }, { t: WORK_PREVIOUS.period, v: '2025' }, { t: 'ONS', v: 'ons' }],
        [{ t: 'Vacancies', v: 'vacancies' }, { t: WORK_PREVIOUS.vacancies, v: 728000 }, { t: WORK_PREVIOUS.period, v: '2025' }, { t: 'ONS', v: 'ons' }],
      ],
      'work-table',
    )}
    <p>Payrolled employees — people paid through PAYE — numbered ${WORK.payrolled} in November 2025,
    ${WORK.payrolledNote}. The Labour Force Survey figures are currently badged as
    official statistics in development while the ONS rebuilds the survey.</p>
    ${sourceNote('ONS, Employment in the UK: December 2025 and Labour market overview, UK (Labour Force Survey and PAYE Real Time Information).')}
  </section>`;
}

// ---- Health ---------------------------------------------------------------
export function health() {
  const nationRows = LIFE_BY_NATION.map((n) => [
    { t: n.nation, v: n.nation },
    { t: `${n.f.toFixed(1)} years`, v: n.f },
    { t: `${n.m.toFixed(1)} years`, v: n.m },
    { t: `${(n.f - n.m).toFixed(1)} years`, v: n.f - n.m },
  ]);
  const extremeRows = LIFE_EXTREMES.map((e) => [
    { t: e.place, v: e.place },
    { t: e.figure, v: parseFloat(e.figure) },
    { t: e.what, v: e.what },
  ]);
  return `
  ${pageHead('Health', 'How long we live, how long we live in good health, and how long we wait for care.')}
  <div class="card-grid four">
    ${card('Life expectancy, women', HEALTH.lifeExpectancyF, 'At birth, 2022 to 2024', 'ONS')}
    ${card('Life expectancy, men', HEALTH.lifeExpectancyM, 'At birth, 2022 to 2024', 'ONS')}
    ${card('Healthy life expectancy, women', HEALTH.healthyLifeF, 'Years in good general health, 2022 to 2024', 'ONS')}
    ${card('Healthy life expectancy, men', HEALTH.healthyLifeM, 'Years in good general health, 2022 to 2024', 'ONS')}
  </div>
  <p>At age 65, women can expect a further ${HEALTH.lifeAt65F} and men a further ${HEALTH.lifeAt65M}.
  In a single year, 2024, life expectancy at birth was ${HEALTH.life2024F} for women and
  ${HEALTH.life2024M} for men. The gap between living long and living well is about 22 years.</p>

  <section>
    <h2>Life expectancy by nation</h2>
    ${sortableTable(
      ['Nation', 'Women', 'Men', 'Gap'],
      nationRows,
      'life-table',
    )}
    ${sourceNote('ONS, National life tables — life expectancy in the UK: 2022 to 2024 (10 December 2025).')}
  </section>

  <section>
    <h2>Where you live matters</h2>
    ${sortableTable(
      ['Place', 'Life expectancy', 'What it is'],
      extremeRows,
      'extremes-table',
    )}
    <p>A man born in Hart, Hampshire, can expect to live ten years longer than a man born in
    Blackpool. A woman born in Kensington and Chelsea can expect 87.1 years — the longest
    of any local area in the UK.</p>
    ${sourceNote('ONS, Life expectancy for local areas of the UK, 2022 to 2024.')}
  </section>

  <section>
    <h2>The NHS waiting list</h2>
    <div class="card-grid four">
      ${card('Treatment pathways waiting', NHS.pathways, `${NHS.patients} individual patients, September 2026`, 'NHS England')}
      ${card('Median wait', NHS.medianWait, 'September 2026', 'NHS England')}
      ${card('Waiting within 18 weeks', NHS.within18Weeks, `The standard is ${NHS.standard18Weeks}`, 'NHS England')}
      ${card('Waiting over a year', NHS.over52Weeks, `${NHS.over65Weeks} waiting over 65 weeks`, 'NHS England')}
    </div>
    <p>The 18-week standard — that 92% of patients should start consultant-led treatment within
    18 weeks of referral — has not been met for years. The government’s ambition is to reach it
    by March 2029.</p>
  </section>

  <section>
    <h2>Emergency care</h2>
    <div class="card-grid three">
      ${card('Seen within 4 hours in A&E', NHS.aeWithin4Hours, `The standard is ${NHS.aeStandard}`, 'NHS England')}
      ${card('A&E attendances', NHS.aeAttendances, 'October 2026', 'NHS England')}
      ${card('Waits over 12 hours for a bed', NHS.aeTwelveHourWaits, 'October 2026', 'NHS England')}
    </div>
    ${sourceNote('NHS England, Referral to treatment (RTT) waiting times, September 2026 (12 November 2026) and A&E Attendances and Emergency Admissions, October 2026. England only.')}
  </section>`;
}

// ---- Education ------------------------------------------------------------
export function education() {
  return `
  ${pageHead('Education', 'What qualifications the working-age population holds, and how that has changed.')}
  <div class="card-grid four">
    ${card('Level 4 or above', EDUCATION.level4Plus, 'Degree-level, ages 19 to 64, Q4 2024', 'DfE / ONS')}
    ${card('Level 3 or above', EDUCATION.level3Plus, 'A-level equivalent and above, ages 19 to 64', 'DfE / ONS')}
    ${card('Level 2 or above', EDUCATION.level2Plus, 'GCSE grade 4 and above, ages 19 to 64', 'DfE / ONS')}
    ${card('Degree as highest qualification', EDUCATION.degree25to64, 'Ages 25 to 64, 2024', 'ONS, Annual Population Survey')}
  </div>

  <section>
    <h2>A more qualified country</h2>
    ${sortableTable(
      ['Measure', '2024', '2004', 'Change'],
      [
        [{ t: 'Degree or equivalent, ages 25–64', v: 'degree' }, { t: EDUCATION.degree25to64, v: 42.5 }, { t: EDUCATION.degree25to64In2004, v: 18.8 }, { t: '+23.7 points', v: 23.7 }],
        [{ t: 'No qualifications, ages 25–64', v: 'none' }, { t: EDUCATION.noQualifications, v: 6.2 }, { t: EDUCATION.noQualificationsIn2004, v: 15.3 }, { t: '−9.1 points', v: -9.1 }],
        [{ t: 'First or higher degree, ages 25–29', v: 'young' }, { t: EDUCATION.degree25to29, v: 53 }, { t: EDUCATION.degree25to29In2016, v: 40 }, { t: '+13 points', v: 13 }],
      ],
      'education-table',
    )}
    <p>The share of 25- to 64-year-olds holding a degree or equivalent has more than doubled since
    2004, from ${EDUCATION.degree25to64In2004} to ${EDUCATION.degree25to64}. Among 25- to
    29-year-olds, ${EDUCATION.degree25to29} held a first or higher degree in the three years to
    2025, up from ${EDUCATION.degree25to29In2016} in the three years to 2016 — but the chance of
    holding one still depends heavily on family background: 72% of 25- to 29-year-olds from higher
    professional backgrounds held a degree, against 35% from lower working backgrounds.</p>
    <p>Education is devolved: England, Scotland, Wales and Northern Ireland run separate school
    systems, so school results are not directly comparable across the UK. The qualification
    figures above are UK-wide.</p>
    ${sourceNote('Department for Education, Education and training statistics for the UK 2025 (ONS Labour Force Survey, Q4 2024); ONS Annual Population Survey 2024 via the Health Foundation; Social Mobility Commission, State of the Nation 2026.')}
  </section>`;
}

// ---- Energy ---------------------------------------------------------------
export function energy() {
  return `
  ${pageHead('Energy', 'Where the country’s electricity comes from — and how fast that is changing.')}
  <div class="card-grid four">
    ${card('Electricity generated', ENERGY.totalGeneration, `${ENERGY.generationChange} on 2023`, 'DESNZ, DUKES 2025')}
    ${card('From renewables', ENERGY.renewablesShare, `${ENERGY.renewablesTwh} — a record`, 'DESNZ, DUKES 2025')}
    ${card('From low-carbon sources', ENERGY.lowCarbonShare, `${ENERGY.lowCarbonTwh}, renewables plus nuclear`, 'DESNZ, DUKES 2025')}
    ${card('From fossil fuels', ENERGY.fossilShare, 'A record low', 'DESNZ, DUKES 2025')}
  </div>

  <section>
    ${figure('The generation mix, 2024', 'Share of UK electricity generation by source. DESNZ, Digest of UK Energy Statistics 2025.', hbarChart(ENERGY_MIX, { label: 'Electricity generation mix, percent' }))}
  </section>
  ${callout('2024 was the first year renewables supplied more than half of the UK’s electricity. Wind alone supplied 29.2% — 83.3 TWh, a record — with offshore wind at 17.0% and onshore wind at 12.2%. Coal generation ceased in September 2024, when the last coal-fired power station closed.')}

  <section>
    <h2>The change in one year</h2>
    ${sortableTable(
      ['Source', 'Share of generation, 2024', '2023', 'Change'],
      [
        [{ t: 'Renewables', v: 'renewables' }, { t: '50.4%', v: 50.4 }, { t: '46.4%', v: 46.4 }, { t: '+4.0 points', v: 4.0 }],
        [{ t: 'Wind', v: 'wind' }, { t: '29.2%', v: 29.2 }, { t: '28.1%', v: 28.1 }, { t: '+1.1 points', v: 1.1 }],
        [{ t: 'Solar', v: 'solar' }, { t: '5.0%', v: 5.0 }, { t: '4.7%', v: 4.7 }, { t: '+0.3 points', v: 0.3 }],
        [{ t: 'Nuclear', v: 'nuclear' }, { t: '14.3%', v: 14.3 }, { t: '13.9%', v: 13.9 }, { t: '+0.4 points', v: 0.4 }],
        [{ t: 'Gas', v: 'gas' }, { t: '30.4%', v: 30.4 }, { t: '34.7%', v: 34.7 }, { t: '−4.3 points', v: -4.3 }],
        [{ t: 'Fossil fuels', v: 'fossil' }, { t: '31.8%', v: 31.8 }, { t: '36.7%', v: 36.7 }, { t: '−4.9 points', v: -4.9 }],
        [{ t: 'Low carbon', v: 'lowcarbon' }, { t: '64.7%', v: 64.7 }, { t: '60.3%', v: 60.3 }, { t: '+4.4 points', v: 4.4 }],
      ],
      'energy-table',
    )}
    <p>Bioenergy generation rose 17% in 2024. Each unit of electricity generated in 2024 carried
    an average of ${ENERGY.carbonIntensity} of CO₂, against 419 gCO₂/kWh in 2014
    (Energy Institute analysis).</p>
    ${sourceNote('DESNZ, Digest of UK Energy Statistics (DUKES) 2025, annual data for 2024 (31 July 2025); RenewableUK summary of DUKES 2025; Energy Institute Statistical Review.')}
  </section>`;
}

// ---- Housing --------------------------------------------------------------
export function housing() {
  const nationRows = [
    [{ t: 'United Kingdom', v: 'uk' }, { t: HOUSING.ukPrice, v: 273000 }, { t: HOUSING.ukAnnual, v: 1.2 }, { t: HOUSING.ukMonthly, v: -0.5 }],
    [{ t: 'England', v: 'england' }, { t: HOUSING.englandPrice, v: 293000 }, { t: '+0.8%', v: 0.8 }, { t: '−0.4%', v: -0.4 }],
    [{ t: 'Wales', v: 'wales' }, { t: HOUSING.walesPrice, v: 215000 }, { t: '+1.8%', v: 1.8 }, { t: '−1.2%', v: -1.2 }],
    [{ t: 'Scotland', v: 'scotland' }, { t: HOUSING.scotlandPrice, v: 198000 }, { t: '+2.3%', v: 2.3 }, { t: '—', v: 0 }],
    [{ t: 'London', v: 'london' }, { t: HOUSING.londonPrice, v: 546000 }, { t: HOUSING.londonAnnual, v: -3.5 }, { t: '−1.4%', v: -1.4 }],
  ];
  const typeRows = HOUSE_BY_TYPE.map((h) => [
    { t: h.type, v: h.type },
    { t: h.price, v: parseInt(h.price.replace(/[^0-9]/g, ''), 10) },
    { t: h.annual, v: parseFloat(h.annual) },
  ]);
  return `
  ${pageHead('Housing', 'What homes cost, where, and how many change hands.')}
  <div class="card-grid four">
    ${card('Average UK house price', HOUSING.ukPrice, `${HOUSING.ukAnnual} on the year, ${HOUSING.ukMonthly} on the month`, 'ONS / UK HPI')}
    ${card('Average price, England', HOUSING.englandPrice, '+0.8% on the year', 'ONS / UK HPI')}
    ${card('Average price, London', HOUSING.londonPrice, `${HOUSING.londonAnnual} on the year`, 'ONS / UK HPI')}
    ${card('Transactions', HOUSING.transactions, 'Residential, September 2026, seasonally adjusted', 'HMRC')}
  </div>

  <section>
    <h2>House prices by nation and region</h2>
    ${sortableTable(
      ['Area', 'Average price, Sep 2026', 'Annual change', 'Monthly change'],
      nationRows,
      'housing-table',
    )}
    <p>The UK average is £3,000 higher than a year ago. London remains by far the dearest market
    — almost exactly twice the UK average — and the only one where prices fell over the year.</p>
  </section>

  <section>
    <h2>House prices by type</h2>
    ${sortableTable(
      ['Property type', 'Average price, Sep 2026', 'Annual change'],
      typeRows,
      'type-table',
    )}
    <p>Detached homes cost more than twice as much as flats on average. Flats were the only
    property type to fall in price over the year.</p>
    ${sourceNote('ONS / HM Land Registry, UK House Price Index, September 2026 (published 18 November 2026). Figures are provisional and based on completed transactions.')}
  </section>`;
}

// ---- Regions --------------------------------------------------------------
export function regions() {
  const nationRows = NATIONS.map((n) => [
    { t: n.nation, v: n.nation },
    { t: fmt(n.population), v: n.population },
    { t: n.share, v: parseFloat(n.share) },
    { t: n.housePrice, v: n.housePrice === '—' ? 0 : parseInt(n.housePrice.replace(/[^0-9]/g, ''), 10) },
    { t: `${n.lifeF.toFixed(1)} years`, v: n.lifeF },
    { t: `${n.lifeM.toFixed(1)} years`, v: n.lifeM },
  ]);
  return `
  ${pageHead('Regions', 'The four nations, and the English regions — who lives where, and what life looks like there.')}
  <section>
    <h2>The four nations</h2>
    ${sortableTable(
      ['Nation', 'Population, mid-2024', 'Share of UK', 'Average house price, Sep 2026', 'Life expectancy, women', 'Life expectancy, men'],
      nationRows,
      'regions-nations-table',
    )}
    <p>England holds 84.6% of the UK’s people. Scotland’s population is barely growing — it is
    projected to peak in the 2030s and then fall — while England’s keeps rising.</p>
  </section>

  <section>
    ${figure('English regions, largest first', 'Population, mid-2024. ONS mid-year estimates. The four regions shown are those with published mid-2024 totals in this release; the North West, Yorkshire and the Humber, East Midlands, West Midlands and North East are covered in the ONS regional dataset.', peopleBars(REGIONS.map((r) => ({ label: r.region, value: r.population, display: `${(r.population / 1000000).toFixed(2)}m` })), { label: 'Population by English region, millions' }))}
  </section>

  <section>
    <h2>Where growth is fastest</h2>
    <p>In the year to mid-2024 every English region grew by between 1.0% and 1.4%. The North West
    grew fastest and London and the South West slowest. London had the highest rates of natural
    change and net international migration, partly offset by people moving out to other regions.
    In four regions — London, the South East, the West Midlands and the East of England — births
    still outnumbered deaths; in the other five, deaths outnumbered births.</p>
    <p>Life expectancy also varies sharply within regions: a man in Hart, Hampshire, lives to 83.7
    on average; a man in Blackpool, to 73.7. See the Health page for the full picture.</p>
    ${sourceNote('ONS, Population estimates for England and Wales: mid-2024 (30 July 2025) and Population estimates for the UK: mid-2024 (26 September 2025); ONS National life tables 2022 to 2024.')}
  </section>`;
}

// ---- Sources --------------------------------------------------------------
export function sources() {
  const rows = SOURCES.map((s) => `<li><strong>${s.name}</strong> — ${s.note}.</li>`).join('');
  return `
  ${pageHead('Sources', 'Every figure on this site comes from an official source. Here is where each one comes from, and when it was published.')}
  <section>
    <h2>Who publishes the numbers</h2>
    <ul class="source-list">${rows}</ul>
  </section>
  <section>
    <h2>The releases behind the figures</h2>
    <ul class="releases">
      <li><span class="release-date">26 Nov 2026</span><span class="release-text">ONS — Long-term international migration, provisional: year ending June 2026.</span><span class="release-source">ONS</span></li>
      <li><span class="release-date">20 Nov 2026</span><span class="release-text">ONS — Public sector finances, UK: October 2026.</span><span class="release-source">ONS</span></li>
      <li><span class="release-date">18 Nov 2026</span><span class="release-text">ONS — Consumer price inflation, UK: October 2026; Private rent and house prices, UK: November 2026.</span><span class="release-source">ONS</span></li>
      <li><span class="release-date">12 Nov 2026</span><span class="release-text">NHS England — Referral to treatment waiting times, September 2026.</span><span class="release-source">NHS England</span></li>
      <li><span class="release-date">5 Nov 2026</span><span class="release-text">Bank of England — Monetary Policy Summary and minutes, November 2026.</span><span class="release-source">Bank of England</span></li>
      <li><span class="release-date">30 Oct 2026</span><span class="release-text">ONS — UK Balance of Payments, The Pink Book: 2026; UK National Accounts, The Blue Book: 2026.</span><span class="release-source">ONS</span></li>
      <li><span class="release-date">1 Oct 2026</span><span class="release-text">ONS — Population estimates for the UK: mid-2025.</span><span class="release-source">ONS</span></li>
      <li><span class="release-date">16 Dec 2025</span><span class="release-text">ONS — Employment in the UK: December 2025 (Labour Force Survey, August to October 2025).</span><span class="release-source">ONS</span></li>
      <li><span class="release-date">10 Dec 2025</span><span class="release-text">ONS — National life tables, life expectancy in the UK: 2022 to 2024.</span><span class="release-source">ONS</span></li>
      <li><span class="release-date">31 Jul 2025</span><span class="release-text">DESNZ — Digest of UK Energy Statistics (DUKES) 2025, annual data for 2024.</span><span class="release-source">DESNZ</span></li>
    </ul>
  </section>
  <section>
    <h2>About this site</h2>
    <p>Britain in Numbers is an independent site built for the make.fun best national statistics
    site competition. It is not affiliated with the Office for National Statistics, the Bank of
    England, or any government department, and it copies no other site’s brand, text or images.
    All figures are as published by their sources; where a figure is provisional, the page says so.
    ${SITE.compiled}.</p>
  </section>`;
}

// ---- Not found --------------------------------------------------------------
export function missing() {
  return `
  ${pageHead('Page not found', 'There is no page at this address.')}
  <p>Try one of the sections above, or <a href="#/">go back to the overview</a>.</p>`;
}
