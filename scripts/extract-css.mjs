// Pulls the CSS out of the <b:skin> CDATA block in theme.xml so the static
// preview in docs/ uses exactly the stylesheet the template ships.
// Run: node scripts/extract-css.mjs
import { readFile, writeFile } from 'node:fs/promises';

const xml = await readFile(new URL('../theme.xml', import.meta.url), 'utf8');
const match = xml.match(/<b:skin><!\[CDATA\[([\s\S]*?)\]\]><\/b:skin>/);
if (!match) {
  console.error('No <b:skin> CDATA block found in theme.xml');
  process.exit(1);
}
const css = match[1].trimStart();
await writeFile(new URL('../docs/margin.css', import.meta.url), css);
console.log(`Wrote docs/margin.css (${css.split('\n').length} lines, ${css.length} bytes)`);
