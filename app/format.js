// Small formatting helpers, one job each: money, discount math, verdict labels
// and the checked-time stamp the site shows on every deal.

export const usd = (n) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

export const VERDICTS = {
  new: { label: 'New low', hint: 'Lowest price the sources have tracked for this item.' },
  strong: { label: 'Strong deal', hint: 'At least 30% off, or at least $100 saved.' },
  routine: { label: 'Routine sale', hint: 'A smaller cut — worth it only if you already wanted it.' },
};

export const verdictLabel = (v) => VERDICTS[v]?.label ?? 'Deal';

export const verdictHint = (v) => VERDICTS[v]?.hint ?? '';

export const checkedAt = (iso) =>
  new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
  }) + ' UTC';

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
