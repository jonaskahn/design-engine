// The report form of a housing company. The server calls check() with what was sent, then render() with the answer.
export const FIELDS = [
  { name: 'flat', label: 'Flat number', type: 'text' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'problem', label: 'What is broken?', type: 'area' },
];

const text = (s = '') => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export function check(values) {
  const errors = {};
  if (!/^\d{1,3}[A-Z]?$/.test(values.flat ?? '')) errors.flat = 'Write the number on your door, for example 12 or 12B.';
  if ((values.phone ?? '').replace(/\D/g, '').length < 7) errors.phone = 'Write a phone number with at least 7 digits.';
  if (!(values.problem ?? '').trim()) errors.problem = 'Say in a few words what is broken.';
  return errors;
}

export function render(values = {}, errors = {}) {
  const tie = (name) => (errors[name] ? ` aria-invalid="true" aria-describedby="${name}-error"` : '');
  const field = ({ name, label, type }) => `
    <div class="field${errors[name] ? ' wrong' : ''}">
      <label for="${name}">${label}</label>
      ${type === 'area' ? `<textarea id="${name}" name="${name}" rows="4"${tie(name)}>${text(values[name])}</textarea>` : `<input id="${name}" name="${name}" type="${type}" value="${text(values[name])}"${tie(name)}>`}${errors[name] ? `
      <p class="error" id="${name}-error">${text(errors[name])}</p>` : ''}
    </div>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Report a repair</title>
<style>
body { font: 16px/1.5 sans-serif; margin: 24px; max-width: 32rem; color: #1c2126; background: #fbfbfa; }
.field { margin-bottom: 20px; }
label { display: block; margin-bottom: 4px; }
input, textarea { box-sizing: border-box; width: 100%; padding: 10px 12px; border: 1px solid #7b848c; border-radius: 4px; font: inherit; }
.wrong input, .wrong textarea { border-color: #b3261e; }
.error { margin: 4px 0 0; color: #b3261e; }
button { padding: 12px 20px; border: 0; border-radius: 4px; background: #1f5f7a; color: #fff; font: inherit; }
</style>
</head>
<body>
  <h1>Report a repair</h1>
  <form method="post" action="/repairs">${FIELDS.map(field).join('')}
    <button type="submit">Send report</button>
  </form>
</body>
</html>
`;
}
