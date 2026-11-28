// Filtering and sorting for the deal list. Pure functions over the deal array:
// filterDeals applies the search text, category, store and minimum-discount
// controls; sortDeals orders the result by the shopper's chosen key.

import { percentOff, saved } from './format.js';

export function filterDeals(all, { query = '', category = 'all', store = 'all', minOff = 0 }) {
  const q = query.trim().toLowerCase();
  return all.filter((d) => {
    if (category !== 'all' && d.category !== category) return false;
    if (store !== 'all' && d.store !== store) return false;
    if (percentOff(d) < minOff) return false;
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export const SORTS = {
  discount: { label: 'Biggest discount first', key: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a) },
  saving: { label: 'Most dollars saved', key: (a, b) => saved(b) - saved(a) },
  priceLow: { label: 'Lowest price first', key: (a, b) => a.price - b.price },
  priceHigh: { label: 'Highest price first', key: (a, b) => b.price - a.price },
  newest: { label: 'New lows first', key: (a, b) => (a.verdict === 'new' ? 0 : 1) - (b.verdict === 'new' ? 0 : 1) || percentOff(b) - percentOff(a) },
};

export function sortDeals(shown, sortKey) {
  const sort = SORTS[sortKey] ?? SORTS.discount;
  return [...shown].sort(sort.key);
}
