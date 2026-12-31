// The orders table of a small shop. Totals are cents.
const COLUMNS = [['id', 'Order'], ['date', 'Date'], ['customer', 'Customer'], ['total', 'Total']];
const money = (cents) => (Number.isFinite(cents) ? `€${(cents / 100).toFixed(2)}` : 'Not priced yet');
const text = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;');

function sorted(orders, sort, down) {
  if (!sort) return orders;
  return orders.toSorted((a, b) => {
    if (a[sort] == null || b[sort] == null) return (a[sort] == null) - (b[sort] == null);
    return (a[sort] < b[sort] ? -1 : a[sort] > b[sort] ? 1 : 0) * (down ? -1 : 1);
  });
}

export function render(orders, { sort, down } = {}) {
  const head = ([key, label]) => {
    const end = key === 'total' ? ' class="number"' : '';
    if (key !== 'date' && key !== 'total') return `<th scope="col">${label}</th>`;
    const now = sort === key ? ` aria-sort="${down ? 'descending' : 'ascending'}"` : '';
    return `<th scope="col"${end}${now}><a href="?sort=${key}${sort === key && !down ? '&amp;down=1' : ''}">${label}</a></th>`;
  };
  const row = (o) => `
      <tr><td>${o.id}</td><td>${o.date}</td><td>${o.customer ? text(o.customer) : 'No name given'}</td><td class="number">${money(o.total)}</td></tr>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Orders</title>
<style>
body { font: 15px/1.5 sans-serif; margin: 24px; color: #1c2126; background: #fbfbfa; }
table { border-collapse: collapse; width: 100%; }
th, td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #d5d9dc; }
.number { text-align: right; font-variant-numeric: tabular-nums; }
</style>
</head>
<body>
  <h1>Orders</h1>
  <table>
    <thead>
      <tr>${COLUMNS.map(head).join('')}</tr>
    </thead>
    <tbody>${sorted(orders, sort, down).map(row).join('')}
    </tbody>
  </table>
</body>
</html>
`;
}
