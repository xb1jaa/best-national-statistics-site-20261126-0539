// Britain in Numbers — the router.
// Hash routes, one page each. Rendering is synchronous, so a screenshot
// script can wait on window.__shotReady before it captures.
//
//   #/                overview
//   #/economy         the economy
//   #/people          people
//   #/work            work
//   #/health          health
//   #/education       education
//   #/energy          energy
//   #/housing         housing
//   #/regions         regions
//   #/sources         sources

import { home, economy, people, work, health, education, energy, housing, regions, sources, missing } from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('nav a'));

const ROUTES = {
  '/': { title: 'Britain in Numbers — the United Kingdom, measured', render: home },
  '/economy': { title: 'The economy | Britain in Numbers', render: economy },
  '/people': { title: 'People | Britain in Numbers', render: people },
  '/work': { title: 'Work | Britain in Numbers', render: work },
  '/health': { title: 'Health | Britain in Numbers', render: health },
  '/education': { title: 'Education | Britain in Numbers', render: education },
  '/energy': { title: 'Energy | Britain in Numbers', render: energy },
  '/housing': { title: 'Housing | Britain in Numbers', render: housing },
  '/regions': { title: 'Regions | Britain in Numbers', render: regions },
  '/sources': { title: 'Sources | Britain in Numbers', render: sources },
};

function routePath() {
  const hash = location.hash || '#/';
  const path = hash.slice(1) || '/';
  return ROUTES[path] ? path : null;
}

function render() {
  window.__shotReady = false;
  const path = routePath();
  const route = path ? ROUTES[path] : null;
  document.title = route ? route.title : 'Page not found | Britain in Numbers';
  app.innerHTML = route ? route.render() : missing();
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === `#${path ?? ''}`);
    if (href === `#${path ?? ''}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  wireSearch();
  wireSorting();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Live-filter the indicator index on the home page.
function wireSearch() {
  const input = document.getElementById('indicator-search');
  const list = document.getElementById('indicator-index');
  const count = document.getElementById('search-count');
  if (!input || !list) return;
  const items = Array.from(list.querySelectorAll('.index-item'));
  const update = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    items.forEach((item) => {
      const hit = !q || item.dataset.name.includes(q);
      item.hidden = !hit;
      if (hit) shown += 1;
    });
    count.textContent = q
      ? `${shown} of ${items.length} figures match “${input.value.trim()}”.`
      : `${items.length} figures indexed. Type to filter.`;
  };
  input.addEventListener('input', update);
  update();
}

// Click a table heading to sort by that column. Numbers sort numerically,
// everything else alphabetically. Clicking again reverses the order.
function wireSorting() {
  document.querySelectorAll('table[data-sortable]').forEach((table) => {
    table.querySelectorAll('th[data-sort]').forEach((th) => {
      th.addEventListener('click', () => {
        const col = Number(th.dataset.sort);
        const tbody = table.querySelector('tbody');
        const rows = Array.from(tbody.querySelectorAll('tr'));
        const ascending = th.getAttribute('aria-sort') !== 'ascending';
        table.querySelectorAll('th').forEach((other) => other.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
        rows.sort((a, b) => {
          const av = a.children[col].dataset.v;
          const bv = b.children[col].dataset.v;
          const an = Number(av);
          const bn = Number(bv);
          let cmp;
          if (!Number.isNaN(an) && !Number.isNaN(bn)) cmp = an - bn;
          else cmp = String(av).localeCompare(String(bv));
          return ascending ? cmp : -cmp;
        });
        rows.forEach((row) => tbody.appendChild(row));
      });
    });
  });
}

window.addEventListener('hashchange', render);
render();
