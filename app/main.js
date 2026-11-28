// DealBeacon wiring: hash routes, search and filter controls, and rendering.
// Routes: #/ is the deal list (search + category/store/discount filters + sort),
// #/deal/<id> is one deal's page. window.__shotReady is false while a page
// renders and true once it is on screen, so a screenshot script knows when
// to capture.

import { CATEGORIES, STORES, deals } from './data.js';
import { SORTS, filterDeals, sortDeals } from './filters.js';
import { escape } from './format.js';
import { dealPage, listPage, missingPage } from './views.js';

const app = document.getElementById('app');
const controls = document.getElementById('controls');

const state = { query: '', category: 'all', store: 'all', minOff: 0, sort: 'discount' };

function option(value, label, selected) {
  return `<option value="${escape(value)}"${selected ? ' selected' : ''}>${escape(label)}</option>`;
}

function renderControls() {
  controls.innerHTML = `<label>Search <input id="q" type="search" placeholder="TV, AirPods, vacuum…" value="${escape(state.query)}"></label>
<label>Category <select id="cat">${option('all', 'All categories', state.category === 'all')}${CATEGORIES.map((c) => option(c, c, state.category === c)).join('')}</select></label>
<label>Store <select id="store">${option('all', 'All stores', state.store === 'all')}${STORES.map((s) => option(s, s, state.store === s)).join('')}</select></label>
<label>Discount <select id="minoff">${option('0', 'Any discount', state.minOff === 0)}${[30, 40, 50, 60].map((n) => option(String(n), `${n}% off or more`, state.minOff === n)).join('')}</select></label>
<label>Sort <select id="sort">${Object.entries(SORTS).map(([k, s]) => option(k, s.label, state.sort === k)).join('')}</select></label>`;
  controls.querySelector('#q').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderList();
  });
  controls.querySelector('#cat').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderList();
  });
  controls.querySelector('#store').addEventListener('change', (e) => {
    state.store = e.target.value;
    renderList();
  });
  controls.querySelector('#minoff').addEventListener('change', (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  controls.querySelector('#sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderList();
  });
}

function renderList() {
  const shown = sortDeals(filterDeals(deals, state), state.sort);
  const newLows = deals.filter((d) => d.verdict === 'new').length;
  app.innerHTML = listPage(shown, { total: deals.length, newLows });
  window.__shotReady = true;
}

function render() {
  window.__shotReady = false;
  const dealMatch = location.hash.match(/^#\/deal\/([^/?]+)/);
  const catMatch = location.hash.match(/^#\/cat\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    controls.innerHTML = '';
    controls.style.display = 'none';
    document.title = `${found ? found.title : 'Not found'} | DealBeacon`;
    app.innerHTML = found
      ? dealPage(found, deals.filter((d) => d.category === found.category))
      : missingPage();
  } else {
    if (catMatch) {
      const cat = decodeURIComponent(catMatch[1]);
      if (CATEGORIES.includes(cat)) state.category = cat;
    } else {
      state.category = 'all';
    }
    document.title = 'DealBeacon — Black Friday 2026 deals, checked live';
    controls.style.display = '';
    renderControls();
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
