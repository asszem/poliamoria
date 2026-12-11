import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const steps = JSON.parse(await read('configuration/journey.json'));

test('the guide starts at the first chapter and advances through each configured step', async () => {
  const homepage = await read('dist/index.html');
  assert.ok(homepage.includes(`class="start-journey" href="./${steps[0].id}/"`));

  assert.doesNotMatch(homepage, /class="journey"/);

  for (const [position, { id }] of steps.entries()) {
    const page = await read(`dist/${id}/index.html`);
    const next = steps[position + 1];
    const destination = next ? `../${next.id}/` : '../';

    assert.doesNotMatch(page, /class="journey"/, id);
    assert.ok(page.includes(`href="#${id}" aria-current="page"`), id);
    assert.ok(page.includes(`class="chapter-next" href="${destination}"`), id);
  }
});

test('each exercise answer control has a suggestion and the plan has a jump link', async () => {
  const page = await read('dist/exercises/index.html');
  const controls = [...page.matchAll(/<textarea rows="3"[^>]*>|<input type="checkbox"[^>]*>/g)];
  assert.ok(controls.length > 0);
  for (const [control] of controls) assert.match(control, /data-action="[^"]+"/);
  assert.match(page, /href="#exercise-plan"/);
  assert.match(page, /id="exercise-plan"/);
});

test('the opening chapter separates the example from three optional reflection cards', async () => {
  const page = await read('dist/understanding/index.html');
  assert.match(page, /id="jealousy-example"[\s\S]*?<\/article>\s*<aside class="privacy-note reflection-intro"[\s\S]*?<\/aside>\s*<details class="reflection-card" data-card-type="reflection" id="first-feelings"/);
  const cards = [...page.matchAll(/<details class="reflection-card" data-card-type="reflection" id="([^"]+)">([\s\S]*?)<\/details>/g)];
  assert.equal(cards.length, 3);
  for (const [, id, body] of cards) {
    const keys = [...body.matchAll(/data-reflection-answer="([^"]+)"/g)].map(([, key]) => key);
    assert.equal(keys.length, 4, id);
    assert.equal(new Set(keys).size, keys.length, id);
    assert.equal([...body.matchAll(/placeholder="Példa: [^"]+"/g)].length, keys.length, id);
    assert.match(body, /class="reflection-continue"/, id);
  }
  assert.match(page, /src="..\/assets\/js\/reflection-cards\.js"/);
});

test('My Answers and its confirmation are available across the guide', async () => {
  for (const path of ['dist/index.html', 'dist/understanding/index.html', 'dist/exercises/index.html']) {
    const page = await read(path);
    assert.match(page, /id="my-answers-toggle"/);
    assert.match(page, /<dialog id="my-answers"/);
    assert.match(page, /"first-feelings":"Az első érzéseim"/);
    assert.match(page, /<dialog id="clear-answers-confirmation"/);
    assert.match(page, /<form method="dialog"/);
  }
});

test('the guide renders an icon and semantic type for each card family', async () => {
  for (const [type, route] of Object.entries({
    information: 'understanding', reflection: 'reflection', exercise: 'exercises',
    resource: 'resources', site: 'about',
  })) {
    const page = await read(`dist/${route}/index.html`);
    assert.match(page, new RegExp(`data-card-type="${type}"[^>]*>[\\s\\S]*?class="card-icon" aria-hidden="true"`));
  }
});
