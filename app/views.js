// HTML for each page, built from the deal data. Every value is escaped before it
// goes into the page. A deal card shows everything a shopper needs at a glance:
// product, store, sale price, usual price, discount, verdict, check time and
// source — with a link out to the store.

import { checkedAt, escape, percentOff, saved, usd, verdictHint, verdictLabel } from './format.js';

export function card(d) {
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="verdict verdict-${d.verdict}" title="${escape(verdictHint(d.verdict))}">${verdictLabel(d.verdict)}</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="category">${escape(d.category)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="checked">Checked ${checkedAt(d.checked)} · ${escape(d.source)}</p>
  <p class="actions"><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a>
  <a class="details" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function statsBar(total, shown, newLows) {
  return `<p class="stats"><strong>${shown}</strong> of <strong>${total}</strong> deals · <strong>${newLows}</strong> at new all-time lows · prices checked 28 Nov 2026</p>`;
}

export function listPage(deals, { total, newLows }) {
  return `<h1>Black Friday + Cyber Monday deals</h1>
<p class="lede">Every deal below was found and price-checked live on 28 November 2026
against the store or a deals source that names the store. Nothing here is a guess:
each card says when its price was read and where.</p>
${statsBar(total, deals.length, newLows)}
<div class="grid">${deals.length === 0 ? '<p class="empty">No deal matches those filters. Try clearing the search or lowering the discount.</p>' : deals.map(card).join('')}</div>`;
}

export function dealPage(d, siblings) {
  const others = siblings
    .filter((o) => o.id !== d.id)
    .slice(0, 3)
    .map(
      (o) =>
        `<li><a href="#/deal/${encodeURIComponent(o.id)}">${escape(o.title)}</a> — ${escape(o.store)} ${usd(o.price)} (${percentOff(o)}% off)</li>`,
    )
    .join('');
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<div class="detail">
  <div class="detail-main">
    <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
    <p class="save">You save ${usd(saved(d))} off the usual price.</p>
    <p class="verdict-line"><span class="verdict verdict-${d.verdict}">${verdictLabel(d.verdict)}</span> ${escape(verdictHint(d.verdict))}</p>
    <p>${escape(d.note)}</p>
    <p class="actions"><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
  </div>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off (save ${usd(saved(d))})</dd>
    <dt>Price checked</dt><dd>${checkedAt(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
</div>
<h2>More in ${escape(d.category)}</h2>
<ul class="related">${others}</ul>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
