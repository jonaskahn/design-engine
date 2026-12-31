// Builds the pages of a small tea shop. Prices are cents.
const file = (name) => name.toLowerCase().replaceAll(' ', '-').replace(/[^a-z0-9-]/g, '');
const price = (cents) => `€${(cents / 100).toFixed(2)}`;
const text = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const page = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${text(title)}</title>
<style>
body { font: 16px/1.5 sans-serif; margin: 24px; max-width: 48rem; color: #1c2126; background: #fbfbfa; }
li { margin-bottom: 16px; }
button { padding: 12px 20px; border: 0; border-radius: 4px; background: #1f5f7a; color: #fff; font: inherit; }
</style>
</head>
<body>
${body}
</body>
</html>
`;

export function build(products) {
  const pages = {};
  pages['index.html'] = page('Leaf and Pot', `<h1>Leaf and Pot</h1>
<ul>${products.map((p) => `
  <li><a href="${file(p.name)}.html">${text(p.name)}</a> ${price(p.price)}${p.stock ? '' : ' · Sold out'}</li>`).join('')}
</ul>`);
  for (const p of products) {
    pages[`${file(p.name)}.html`] = page(p.name, `<p><a href="index.html">All teas</a></p>
<h1>${text(p.name)}</h1>
<p>${p.about}</p>
<p>${price(p.price)}</p>
${p.stock ? `<form method="post" action="/cart"><input type="hidden" name="product" value="${p.id}"><button type="submit">Add to cart</button></form>` : '<p>Sold out. We don’t know yet when it is back.</p>'}`);
  }
  return pages;
}
