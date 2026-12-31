// Settings of a small notes app, kept in the browser under one key.
export const KEY = 'notes-settings';
export const STANDARD = { language: 'en', sounds: true, backup: true, size: 'medium', weekly: false };
const LANGUAGES = { en: 'English', de: 'Deutsch', vi: 'Tiếng Việt' }, SIZES = { small: 'Small', medium: 'Medium', large: 'Large' };

export function load(store) {
  return { ...STANDARD, ...JSON.parse(store.getItem(KEY) ?? '{}') };
}

export function save(store, change) {
  store.setItem(KEY, JSON.stringify({ ...load(store), ...change }));
  return load(store);
}

export function render(settings) {
  const choice = (name, label, options) => `
    <p><label for="${name}">${label}</label>
      <select id="${name}" name="${name}">${Object.entries(options).map(([value, text]) => `<option value="${value}"${settings[name] === value ? ' selected' : ''}>${text}</option>`).join('')}</select></p>`;
  const onOff = (name, label) => `
    <p><label><input type="checkbox" name="${name}"${settings[name] ? ' checked' : ''}> ${label}</label></p>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Settings</title>
<style>
body { font: 16px/1.5 sans-serif; margin: 24px; max-width: 36rem; color: #1c2126; background: #fbfbfa; }
select, button { min-height: 40px; padding: 8px 12px; border: 1px solid #7b848c; border-radius: 4px; background: #fff; font: inherit; }
</style>
</head>
<body>
  <h1>Settings</h1>
  <form>${choice('language', 'Language', LANGUAGES)}${choice('size', 'Text size', SIZES)}${onOff('sounds', 'Play sounds')}${onOff('backup', 'Back up every night')}${onOff('weekly', 'Weekly summary by email')}
    <button type="submit">Save changes</button>
  </form>
</body>
</html>
`;
}
