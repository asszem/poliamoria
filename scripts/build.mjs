import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';

import { renderExercises, renderQuestions, renderResources } from './render-content.mjs';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const sectionsDirectory = new URL('src/sections/', root);
const read = (file) => readFile(file, 'utf8');

const files = (await readdir(sectionsDirectory)).filter((file) => file.endsWith('.html')).sort();
const sections = await Promise.all(files.map((file) => read(new URL(file, sectionsDirectory))));
const template = await read(new URL('index.html', root));
const loadData = async (name) => JSON.parse(await read(new URL(`src/data/${name}.json`, root)));
const [exercises, questions, resources] = await Promise.all([
  loadData('exercises'), loadData('questions'), loadData('resources'),
]);

const home = 'home';
const siteTitle = 'Féltékenység';
const siteUrl = 'https://asszem.github.io/poliamoria/';
const route = (id) => id === home ? '' : `${id}/`;
const pages = sections.map((section) => {
  const [, id] = section.match(/^<section id="([^"]+)"/);
  const title = id === home ? siteTitle : section.match(/<h2>([^<]+)<\/h2>/)[1];
  return { id, title, section };
});

const content = new Map([
  ['exercises', () => renderExercises(exercises).replace(/<(\/?)h4>/g, '<$1h3>')],
  ['reflection', () => renderQuestions(questions)],
  ['resources', () => renderResources(resources)],
]);
const anchorPages = new Map([['main', null]]);
for (const page of pages) {
  if (page.id !== home) {
    page.section = page.section.replace(/<(\/?)h([2-4])\b/g, (_, slash, level) => `<${slash}h${Number(level) - 1}`);
  }
  const render = content.get(page.id);
  if (render) page.section = page.section.replace(`<!-- ${page.id} -->`, render);
  for (const [, anchor] of page.section.matchAll(/\sid="([a-z0-9-]+)"/g)) {
    if (anchorPages.has(anchor)) throw new Error(`Duplicate anchor: ${anchor}`);
    anchorPages.set(anchor, page.id);
  }
}

const primaryPages = pages.slice(0, pages.findIndex(({ id }) => id === 'about'));

function chapterEnd(page) {
  if (page.id === home) return '';
  const position = primaryPages.indexOf(page);
  const previous = position > 0 ? primaryPages[position - 1] : null;
  const next = position > 0 ? primaryPages[position + 1] : null;
  return `<div class="chapter-end">
    <p>A szakasz vége</p>
    <nav class="chapter-links" aria-label="Útmutató lapozása">
      ${previous ? `<a href="#${previous.id}"><span>Előző</span>${previous.title}</a>` : ''}
      ${next ? `<a href="#${next.id}"><span>Következő</span>${next.title}</a>` :
        '<a href="#home">Vissza a kezdőlapra</a>'}
    </nav>
  </div>`;
}

function renderPage(page) {
  const prefix = page.id === home ? './' : '../';
  const pageTitle = page.id === home ? siteTitle : `${page.title} | ${siteTitle}`;
  const legacyLinks = page.id === home ? Object.fromEntries([...anchorPages]
    .filter(([, owner]) => owner && owner !== home)
    .map(([anchor, owner]) => [anchor, `./${route(owner)}${anchor === owner ? '' : `#${anchor}`}`])) : null;

  return template
    .replace(`<title>${siteTitle}</title>`, `<title>${pageTitle}</title>`)
    .replace(`property="og:title" content="${siteTitle}"`, `property="og:title" content="${page.title}"`)
    .replace(`property="og:url" content="${siteUrl}"`, `property="og:url" content="${siteUrl}${route(page.id)}"`)
    .replaceAll('"./assets/', `"${prefix}assets/`)
    .replace('<!-- exercise-script -->', page.id === 'exercises' ?
      `<script type="module" src="${prefix}assets/js/exercises.js"></script>` : '')
    .replace('<!-- sections -->', () => page.section + chapterEnd(page))
    .replace(/href="#([a-z0-9-]+)"/g, (original, anchor) => {
      if (!anchorPages.has(anchor)) throw new Error(`Unknown anchor: ${anchor}`);
      const owner = anchorPages.get(anchor);
      if (anchor === page.id) return original + ' aria-current="page"';
      if (!owner || owner === page.id) return original;
      const fragment = anchor === owner ? '' : `#${anchor}`;
      return `href="${prefix}${route(owner)}${fragment}"`;
    })
    .replace('</body>', () => legacyLinks ?
      `  <script type="application/json" id="legacy-links">${JSON.stringify(legacyLinks)}</script>\n</body>` :
      '</body>');
}

await mkdir(output, { recursive: true });
await cp(new URL('assets/', root), new URL('assets/', output), { recursive: true });
for (const page of pages) {
  const directory = new URL(route(page.id), output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), renderPage(page));
}
