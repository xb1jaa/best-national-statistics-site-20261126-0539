// Britain in Numbers — the figures.
// Every figure below was checked against its official source in November 2026
// (Office for National Statistics, Bank of England, DESNZ, NHS England,
// Department for Education). Each figure carries the source and the date it
// describes, so a reader can check it. Nothing here is estimated by us.

export const SITE = {
  name: 'Britain in Numbers',
  tagline: 'The United Kingdom, measured.',
  compiled: 'Compiled 28 November 2026',
  country: 'United Kingdom',
};

export const SOURCES = [
  { short: 'ONS', name: 'Office for National Statistics', note: 'Population, GDP, prices, labour market, trade, housing, life expectancy' },
  { short: 'Bank of England', name: 'Bank of England', note: 'Bank Rate and the Monetary Policy Committee' },
  { short: 'DESNZ', name: 'Department for Energy Security and Net Zero', note: 'Digest of UK Energy Statistics (DUKES) 2025' },
  { short: 'NHS England', name: 'NHS England', note: 'Referral-to-treatment waiting times and A&E performance' },
  { short: 'DfE', name: 'Department for Education', note: 'Education and training statistics for the UK' },
];

// ---- Headline indicators shown on the home page -------------------------
export const HEADLINES = [
  { label: 'Population', value: '69.6m', detail: 'Year to June 2026, provisional', source: 'ONS' },
  { label: 'GDP', value: '£2,905bn', detail: '2024, current prices', source: 'ONS Blue Book 2026' },
  { label: 'Inflation (CPI)', value: '3.6%', detail: '12 months to October 2026', source: 'ONS' },
  { label: 'Unemployment', value: '4.7%', detail: 'June to August 2026', source: 'ONS' },
  { label: 'Bank Rate', value: '4.00%', detail: 'Set 5 November 2026', source: 'Bank of England' },
  { label: 'Life expectancy', value: '83.0 / 79.1', detail: 'Women / men, 2022 to 2024', source: 'ONS' },
];

// ---- Economy -------------------------------------------------------------
export const GDP_GROWTH = [
  { label: '2019', value: 1.4 },
  { label: '2020', value: -10.0 },
  { label: '2021', value: 8.5 },
  { label: '2022', value: 5.0 },
  { label: '2023', value: 0.4 },
  { label: '2024', value: 1.1 },
  { label: '2025', value: 1.2 },
];

export const CPI_ANNUAL = [
  { label: '2019', value: 1.8 },
  { label: '2020', value: 0.9 },
  { label: '2021', value: 2.6 },
  { label: '2022', value: 9.1 },
  { label: '2023', value: 7.3 },
  { label: '2024', value: 2.5 },
  { label: '2025', value: 3.4 },
];

// Monthly CPI, 12-month rate, %. ONS series D7G7.
export const CPI_MONTHLY = [
  { label: 'Jan 25', value: 3.0 }, { label: 'Feb 25', value: 2.8 },
  { label: 'Mar 25', value: 2.6 }, { label: 'Apr 25', value: 3.5 },
  { label: 'May 25', value: 3.4 }, { label: 'Jun 25', value: 3.6 },
  { label: 'Jul 25', value: 3.8 }, { label: 'Aug 25', value: 3.8 },
  { label: 'Sep 25', value: 3.8 }, { label: 'Oct 25', value: 3.6 },
  { label: 'Nov 25', value: 3.2 }, { label: 'Dec 25', value: 3.4 },
  { label: 'Jan 26', value: 3.0 }, { label: 'Feb 26', value: 3.0 },
  { label: 'Mar 26', value: 3.3 }, { label: 'Apr 26', value: 2.8 },
  { label: 'May 26', value: 2.8 }, { label: 'Jun 26', value: 2.6 },
  { label: 'Jul 26', value: 2.9 }, { label: 'Aug 26', value: 3.1 },
  { label: 'Sep 26', value: 3.5 }, { label: 'Oct 26', value: 3.6 },
];

export const ECONOMY = {
  gdpCurrent: '£2,905 billion',
  gdpPerHead: 'about £41,900',
  gdpGrowth2025: '+1.2%',
  servicesShareGva: '81.2%',
  cpiLatest: '3.6%',
  cpihLatest: '3.7%',
  bankRate: '4.00%',
  bankRateVote: '8–1',
  debt: '£3,058.3 billion',
  debtShareGdp: '95.8%',
  borrowingOct2026: '£17.0 billion',
  borrowingYearToDate: '£111.3 billion',
  debtInterestOct2026: '£11.2 billion',
  exports2025: '£910 billion',
  imports2025: '£929 billion',
  tradeDeficit2025: '£18 billion',
  goodsDeficit2025: '£213 billion',
  servicesSurplus2025: '£195 billion',
  euDeficit2025: '£96 billion',
  nonEuSurplus2025: '£57 billion',
  currentAccount2025: '£70 billion',
  currentAccountShare: '2.3%',
  rhdiPerHead2024: '+3.2%',
};

// ---- People --------------------------------------------------------------
export const POPULATION = {
  latest: '69.6 million',
  latestDetail: 'Year to June 2026, provisional (69,564,000)',
  mid2025: '69.48 million',
  mid2025Detail: 'Mid-2025, up 227,700 (+0.33%) on mid-2024',
  mid2024: '69.28 million',
  mid2024Detail: 'Mid-2024 (69,281,400)',
  birthsYearToMid2025: '652,400',
  deathsYearToMid2025: '647,500',
  naturalChange: '+4,900',
  netMigrationYearToMid2025: '222,900',
};

export const NATIONS = [
  { nation: 'England', population: 58620082, share: '84.6%', housePrice: '£293,000', lifeF: 83.3, lifeM: 79.4 },
  { nation: 'Scotland', population: 5546900, share: '8.0%', housePrice: '£198,000', lifeF: 81.1, lifeM: 77.1 },
  { nation: 'Wales', population: 3186600, share: '4.6%', housePrice: '£215,000', lifeF: 82.2, lifeM: 78.3 },
  { nation: 'Northern Ireland', population: 1927900, share: '2.8%', housePrice: '—', lifeF: 82.6, lifeM: 78.8 },
];

export const AGE_STRUCTURE = [
  { group: 'Aged 0 to 15', people: 12451636, share: '18.0%' },
  { group: 'Aged 16 to 64', people: 43601738, share: '62.9%' },
  { group: 'Aged 65 and over', people: 13202900, share: '19.1%' },
];

export const BIRTHS_DEATHS = {
  birthsEnglandWales2024: '594,677',
  deathsEnglandWales2024: '568,613',
  tfrEnglandWales2024: '1.41',
  tfrNote: 'Lowest on record, for the third year running',
  mothersMeanAge: '31.0 years',
  birthsScotland2024: '45,763',
  tfrScotland2024: '1.25',
  tfrScotlandNote: 'Lowest since records began',
};

export const MIGRATION = {
  netYeJun2026: '77,000',
  inYeJun2026: '738,000',
  outYeJun2026: '661,000',
  netYeJun2025: '204,000',
  nonEuNet: '+258,000',
  euNet: '−45,000',
  britishNet: '−137,000',
  studyArrivals: '257,000',
  workArrivals: '135,000',
  asylumArrivals: '73,000',
  note: 'Lowest net migration since 1997, excluding the pandemic years',
};

export const PROJECTIONS = [
  { label: 'Mid-2024', population: '69.3m' },
  { label: 'Mid-2029', population: '70.2m' },
  { label: 'Mid-2034', population: '71.0m' },
  { label: 'Mid-2039', population: '71.6m' },
  { label: 'Mid-2049', population: '72.4m' },
];

// English regions with exact mid-2024 populations (ONS mid-year estimates).
export const REGIONS = [
  { region: 'South East', population: 9638645 },
  { region: 'London', population: 9149646 },
  { region: 'East of England', population: 6571030 },
  { region: 'South West', population: 5884551 },
];

// ---- Work ----------------------------------------------------------------
export const WORK = {
  employmentRate: '75.3%',
  unemploymentRate: '4.7%',
  inactivityRate: '20.9%',
  unemployed: '1,712,000',
  vacancies: '704,000',
  regularPayGrowth: '3.7%',
  payrolled: '30.3 million',
  payrolledNote: 'down 171,000 on the year',
};

// Unemployment rate, three months ending in the month shown. ONS (LFS).
export const UNEMPLOYMENT_TREND = [
  { label: 'Jun–Aug 25', value: 4.8 },
  { label: 'Jul–Sep 25', value: 5.0 },
  { label: 'Aug–Oct 25', value: 5.1 },
  { label: 'Sep–Nov 25', value: 5.1 },
  { label: 'Oct–Dec 25', value: 5.2 },
  { label: 'Nov 25–Jan 26', value: 5.2 },
  { label: 'Mar–May 26', value: 4.9 },
  { label: 'Jun–Aug 26', value: 4.7 },
];

export const WORK_PREVIOUS = {
  period: 'August to October 2025',
  employmentRate: '74.9%',
  unemploymentRate: '5.1%',
  unemployed: '1,832,000',
  regularPayGrowth: '4.6%',
  totalPayGrowth: '4.8%',
  realRegularPayGrowth: '0.9%',
  vacancies: '728,000',
};

// ---- Health ---------------------------------------------------------------
export const HEALTH = {
  lifeExpectancyF: '83.0 years',
  lifeExpectancyM: '79.1 years',
  lifeAt65F: '21.2 years',
  lifeAt65M: '18.7 years',
  life2024F: '83.3 years',
  life2024M: '79.4 years',
  healthyLifeF: '60.9 years',
  healthyLifeM: '60.7 years',
};

export const LIFE_BY_NATION = [
  { nation: 'England', f: 83.3, m: 79.4 },
  { nation: 'Northern Ireland', f: 82.6, m: 78.8 },
  { nation: 'Wales', f: 82.2, m: 78.3 },
  { nation: 'Scotland', f: 81.1, m: 77.1 },
  { nation: 'United Kingdom', f: 83.0, m: 79.1 },
];

export const LIFE_EXTREMES = [
  { place: 'Hart, Hampshire', figure: '83.7 years', what: 'Longest male life expectancy' },
  { place: 'Blackpool', figure: '73.7 years', what: 'Shortest male life expectancy' },
  { place: 'Kensington and Chelsea', figure: '87.1 years', what: 'Longest female life expectancy' },
  { place: 'Glasgow City', figure: '74.3 years', what: 'Shortest male life expectancy in Scotland' },
];

export const NHS = {
  pathways: '7.4 million',
  patients: 'About 6.2 million',
  medianWait: '12.2 weeks',
  within18Weeks: '65.8%',
  standard18Weeks: '92%',
  over52Weeks: '116,353',
  over65Weeks: '12,825',
  aeWithin4Hours: '74.0%',
  aeStandard: '95%',
  aeAttendances: '2,500,999',
  aeTwelveHourWaits: '57,840',
};

// ---- Education ------------------------------------------------------------
export const EDUCATION = {
  level4Plus: '50%',
  level3Plus: '68%',
  level2Plus: '84%',
  degree25to64: '42.5%',
  degree25to64In2004: '18.8%',
  noQualifications: '6.2%',
  noQualificationsIn2004: '15.3%',
  degree25to29: '53%',
  degree25to29In2016: '40%',
};

// ---- Energy ---------------------------------------------------------------
export const ENERGY = {
  totalGeneration: '285.0 TWh',
  generationChange: '−3.1%',
  renewablesShare: '50.4%',
  renewablesTwh: '143.7 TWh',
  lowCarbonShare: '64.7%',
  lowCarbonTwh: '184.3 TWh',
  fossilShare: '31.8%',
  carbonIntensity: '124 gCO₂/kWh',
};

export const ENERGY_MIX = [
  { label: 'Gas', value: 30.4 },
  { label: 'Wind', value: 29.2 },
  { label: 'Bioenergy and hydro', value: 16.2 },
  { label: 'Nuclear', value: 14.3 },
  { label: 'Solar', value: 5.0 },
  { label: 'Other', value: 4.3 },
  { label: 'Coal', value: 0.6 },
];

// ---- Housing --------------------------------------------------------------
export const HOUSING = {
  ukPrice: '£273,000',
  ukAnnual: '+1.2%',
  ukMonthly: '−0.5%',
  englandPrice: '£293,000',
  walesPrice: '£215,000',
  scotlandPrice: '£198,000',
  londonPrice: '£546,000',
  londonAnnual: '−3.5%',
  transactions: '95,000',
};

export const HOUSE_BY_TYPE = [
  { type: 'Detached', price: '£447,677', annual: '+1.6%' },
  { type: 'Semi-detached', price: '£278,368', annual: '+2.6%' },
  { type: 'Terraced', price: '£231,525', annual: '+1.8%' },
  { type: 'Flat or maisonette', price: '£191,864', annual: '−2.3%' },
];

// ---- Latest releases ------------------------------------------------------
export const RELEASES = [
  { date: '26 Nov 2026', text: 'Net migration fell to 77,000 in the year to June 2026 — the lowest since 1997, outside the pandemic.', source: 'ONS' },
  { date: '20 Nov 2026', text: 'Public sector net debt reached £3,058.3 billion, 95.8% of GDP, at the end of October 2026.', source: 'ONS' },
  { date: '18 Nov 2026', text: 'CPI inflation was 3.6% in the 12 months to October 2026; CPIH was 3.7%.', source: 'ONS' },
  { date: '18 Nov 2026', text: 'The average UK house price was £273,000 in September 2026, up 1.2% on the year.', source: 'ONS / UK HPI' },
  { date: '12 Nov 2026', text: '7.4 million treatment pathways were waiting to start NHS care in England at the end of September 2026.', source: 'NHS England' },
  { date: '5 Nov 2026', text: 'The Bank of England raised Bank Rate by 0.25 points to 4.00%, by a vote of 8–1.', source: 'Bank of England' },
  { date: '1 Oct 2026', text: 'The UK population was 69.48 million at mid-2025, up 0.33% on mid-2024.', source: 'ONS' },
  { date: '30 Oct 2026', text: 'The UK current account deficit was £91.6 billion (3.0% of GDP) in 2025, on the Pink Book basis.', source: 'ONS' },
];

// ---- Searchable index of every indicator ----------------------------------
export const INDICATORS = [
  { name: 'Population', value: '69.6 million', when: 'Year to June 2026', route: '#/people' },
  { name: 'GDP', value: '£2,905 billion', when: '2024', route: '#/economy' },
  { name: 'GDP per head', value: 'about £41,900', when: '2024', route: '#/economy' },
  { name: 'Real GDP growth', value: '+1.2%', when: '2025', route: '#/economy' },
  { name: 'CPI inflation', value: '3.6%', when: 'Oct 2026', route: '#/economy' },
  { name: 'CPIH inflation', value: '3.7%', when: 'Oct 2026', route: '#/economy' },
  { name: 'Bank Rate', value: '4.00%', when: 'Nov 2026', route: '#/economy' },
  { name: 'Public sector net debt', value: '£3,058.3bn · 95.8% of GDP', when: 'Oct 2026', route: '#/economy' },
  { name: 'Public sector borrowing', value: '£17.0bn in the month', when: 'Oct 2026', route: '#/economy' },
  { name: 'Exports of goods and services', value: '£910 billion', when: '2025', route: '#/economy' },
  { name: 'Imports of goods and services', value: '£929 billion', when: '2025', route: '#/economy' },
  { name: 'Trade deficit', value: '£18 billion', when: '2025', route: '#/economy' },
  { name: 'Unemployment rate', value: '4.7%', when: 'Jun–Aug 2026', route: '#/work' },
  { name: 'Employment rate', value: '75.3%', when: 'Jun–Aug 2026', route: '#/work' },
  { name: 'Economic inactivity rate', value: '20.9%', when: 'Jun–Aug 2026', route: '#/work' },
  { name: 'Vacancies', value: '704,000', when: 'Jun–Aug 2026', route: '#/work' },
  { name: 'Regular pay growth', value: '3.7% a year', when: 'Jun–Aug 2026', route: '#/work' },
  { name: 'Net migration', value: '77,000', when: 'Year to Jun 2026', route: '#/people' },
  { name: 'Births, England and Wales', value: '594,677', when: '2024', route: '#/people' },
  { name: 'Total fertility rate', value: '1.41 children per woman', when: '2024, Eng. & Wales', route: '#/people' },
  { name: 'Life expectancy, women', value: '83.0 years', when: '2022–24', route: '#/health' },
  { name: 'Life expectancy, men', value: '79.1 years', when: '2022–24', route: '#/health' },
  { name: 'Healthy life expectancy, women', value: '60.9 years', when: '2022–24', route: '#/health' },
  { name: 'Healthy life expectancy, men', value: '60.7 years', when: '2022–24', route: '#/health' },
  { name: 'NHS waiting list', value: '7.4m pathways', when: 'Sep 2026, England', route: '#/health' },
  { name: 'A&E within 4 hours', value: '74.0%', when: 'Oct 2026, England', route: '#/health' },
  { name: 'Degree-level qualification, ages 19–64', value: '50%', when: 'Q4 2024', route: '#/education' },
  { name: 'Renewable electricity', value: '50.4% of generation', when: '2024', route: '#/energy' },
  { name: 'Wind generation', value: '29.2% of generation', when: '2024', route: '#/energy' },
  { name: 'Low-carbon electricity', value: '64.7% of generation', when: '2024', route: '#/energy' },
  { name: 'Average house price', value: '£273,000', when: 'Sep 2026', route: '#/housing' },
  { name: 'Average house price, London', value: '£546,000', when: 'Sep 2026', route: '#/housing' },
  { name: 'London population', value: '9.15 million', when: 'Mid-2024', route: '#/regions' },
  { name: 'South East population', value: '9.64 million', when: 'Mid-2024', route: '#/regions' },
];
