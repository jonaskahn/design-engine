// The orders table of a small shop. Totals are cents.
const COLUMNS = [['id', 'Order'], ['date', 'Date'], ['customer', 'Customer'], ['total', 'Total']];
const money = (cents) => `€${(cents / 100).toFixed(2)}`;

export function render(orders, { sort, down } = {}) {
  const row = (o) => `
      <tr><td>${o.id}</td><td>${o.date}</td><td>${o.customer}</td><td class="number">${money(o.total)}</td></tr>`;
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
      <tr>${COLUMNS.map(([key, label]) => `<th scope="col"${key === 'total' ? ' class="number"' : ''}>${label}</th>`).join('')}</tr>
    </thead>
    <tbody>${orders.map(row).join('')}
    </tbody>
  </table>
</body>
</html>
`;
}
