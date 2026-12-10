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
const page = template.replace('<!-- sections -->', () => sections.join('\n'))
  .replace('<!-- exercises -->', () => renderExercises(exercises))
  .replace('<!-- reflection -->', () => renderQuestions(questions))
  .replace('<!-- resources -->', () => renderResources(resources));

await mkdir(output, { recursive: true });
await cp(new URL('assets/', root), new URL('assets/', output), { recursive: true });
await writeFile(new URL('index.html', output), page);
