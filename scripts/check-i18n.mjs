// Checks every language file against English: same keys, same list lengths, same {placeholders},
// same <tags> and, for the legal pages, the same block markers and link addresses.
// Run with: npm run check:i18n
const LANGS = ['es', 'pt', 'it', 'zh', 'ar'];
const FOLDERS = ['', 'pages/', 'legal/'];
const load = async (path) => (await import(`../src/i18n/${path}.js`)).default;

const flatten = (node, prefix = '', out = {}) => {
  if (typeof node === 'string') out[prefix] = node;
  else for (const [k, v] of Object.entries(node)) flatten(v, prefix ? `${prefix} > ${k}` : k, out);
  return out;
};
const marks = (s) =>
  [
    ...(s.match(/\{\w+\}/g) ?? []),
    ...(s.match(/<\/?\w+>/g) ?? []),
    ...(s.match(/\]\([^)]+\)/g) ?? []),
    ...(s.match(/^(# \w+\||> |\* |- |@toc )/) ?? []).slice(0, 1),
  ]
    .sort()
    .join(' ');

let problems = 0;
const report = (...args) => {
  problems += 1;
  console.log(...args);
};

for (const folder of FOLDERS) {
  const en = flatten(await load(`${folder}en`));
  for (const lang of LANGS) {
    const file = `${folder}${lang}.js`;
    const other = flatten(await load(`${folder}${lang}`));
    for (const key of Object.keys(en)) {
      if (!(key in other)) report(`${file}: missing "${key}"`);
      else if (!other[key].trim() && en[key].trim()) report(`${file}: empty "${key}"`);
      else if (marks(en[key]) !== marks(other[key])) report(`${file}: "${key}" should contain ${marks(en[key])} but has ${marks(other[key])}`);
    }
    for (const key of Object.keys(other)) if (!(key in en)) report(`${file}: "${key}" is not in English`);
  }
}
console.log(problems ? `${problems} problem(s) found` : `All ${LANGS.length} languages match English`);
process.exit(problems ? 1 : 0);
