// The last step of `yarn build`: renders the page with the server bundle and writes it into
// dist/index.html, so it reads without JavaScript and search engines see the text. Fails the
// build rather than ship an empty page or one that points at a file that isn't there.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const serverDir = join(root, 'dist-server');
const page = join(dist, 'index.html');
const SLOT = '<!--app-html-->';

const fail = (message) => {
  console.error(`prerender: ${message}`);
  process.exit(1);
};

const template = readFileSync(page, 'utf8');
if (!template.includes(SLOT)) fail(`dist/index.html has no ${SLOT}`);

const { render } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href);
const html = render();
if (!html.includes('<h1')) fail('the rendered page has no <h1>');

// A function, since a plain replacement string would read `$` in the page as a pattern.
const out = template.replace(SLOT, () => html);

// The two builds name hashed files separately; every one the page asks for must be in dist/.
const files = [...out.matchAll(/(?:src|href)="(\/[^"#]+)"/g)].map((match) => match[1]);
const missing = files.filter((file) => !existsSync(join(dist, file)));
if (missing.length) fail(`dist/ lacks ${missing.join(', ')}`);

writeFileSync(page, out);
rmSync(serverDir, { recursive: true });
console.log(`prerendered dist/index.html (${files.length} files checked)`);
