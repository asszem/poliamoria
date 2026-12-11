import { clearAnswers, getAnswers, notifyAnswers, observeAnswers, editAnswer } from './reflection-storage.js';

const { titles, sections, total } = JSON.parse(document.querySelector('#reflection-titles').textContent);
const badge = document.querySelector('.answers-badge');
const page = document.querySelector('#my-answers');
const groups = page?.querySelector('.answers-groups');
const status = page?.querySelector('.answers-status');

let view = 'reflection';

function createAnswer({ card, route, id, question, answer }) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  label.textContent = sections[card] ? `${sections[card]}.${id}. ${question}` : question;
  const response = document.createElement('button');
  response.type = 'button';
  response.className = 'answers-response';
  response.textContent = answer;
  response.addEventListener('click', () => {
    const form = document.createElement('form');
    const field = document.createElement('textarea');
    field.id = `saved-answer-${card}-${id}`;
    field.rows = 3;
    field.value = answer;
    label.htmlFor = field.id;

    const submit = document.createElement('button');
    submit.textContent = 'Kész';
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.textContent = 'Mégse';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Válasz törlése';
    const actions = document.createElement('div');
    actions.className = 'answers-edit-actions';
    actions.append(submit, cancel, remove);
    form.append(field, actions);
    remove.addEventListener('click', () => {
      field.value = '';
      form.requestSubmit();
    });
    response.replaceWith(form);
    field.focus();

    cancel.addEventListener('click', () => {
      label.removeAttribute('for');
      form.replaceWith(response);
      response.focus();
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!editAnswer({ card, route, id }, field.value.trim() ? field.value : '')) {
        status.textContent = 'A böngésző nem tudta menteni a választ.';
        return;
      }
      status.textContent = 'A változtatást mentettük.';
      notifyAnswers();
      (groups.querySelector('.answers-response') ?? page.querySelector('.answers-return')).focus();
    });
  });
  item.append(label, response);
  return item;
}

function renderAnswers() {
  const allAnswers = getAnswers();
  const answers = allAnswers.filter(({ route }) => (route === 'exercises') === (view === 'exercises'));
  badge.textContent = String(allAnswers.length);
  badge.hidden = allAnswers.length === 0;
  if (!page) return;

  const exerciseView = view === 'exercises';
  const empty = page.querySelector('.answers-empty');
  empty.hidden = answers.length > 0;
  empty.textContent = exerciseView ? 'Még nincs mentett gyakorlatválasz.' : 'Még nincs mentett önreflexiós válasz.';
  const returnLink = page.querySelector('.answers-return');
  returnLink.href = exerciseView ? '../exercises/' : '../understanding/';
  returnLink.textContent = exerciseView ? 'Vissza a gyakorlatokhoz' : 'Vissza az önreflexiós kérdésekhez';
  page.querySelector('.answers-count').textContent = exerciseView ? `${answers.length} mentett gyakorlatválasz` : `${answers.length} / ${total} kérdés megválaszolva`;
  const progress = page.querySelector('.answers-progress');
  progress.max = total || 1;
  progress.value = answers.length;
  progress.hidden = exerciseView || total === 0;

  const collapsed = new Set([...groups.querySelectorAll('details:not([open])')].map((group) => group.dataset.card));
  answers.sort((a, b) =>
    (sections[a.card] ?? Infinity) - (sections[b.card] ?? Infinity) ||
    a.card.localeCompare(b.card) ||
    Number(a.id) - Number(b.id));
  const byCard = new Map();
  for (const answer of answers) {
    const { card } = answer;
    if (!byCard.has(card)) {
      const group = document.createElement('details');
      group.dataset.card = card;
      group.open = !collapsed.has(card);
      const title = document.createElement('summary');
      const list = document.createElement('ul');
      const source = document.createElement('a');
      source.href = new URL(`../../${answer.route}/#${card}`, import.meta.url).href;
      source.textContent = exerciseView ? answer.title : titles[card] ?? 'Önreflexiós kérdések';
      if (sections[card]) source.prepend(`${sections[card]}. `);
      title.append(source);
      list.className = 'answers-list';
      group.append(title, list);
      byCard.set(card, { group, list });
    }
    byCard.get(card).list.append(createAnswer(answer));
  }
  groups.replaceChildren(...Array.from(byCard.values(), ({ group }) => group));
}

if (page) {
  const tabs = page.querySelectorAll('[data-answers-view]');
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      view = tab.dataset.answersView;
      for (const option of tabs) option.setAttribute('aria-pressed', String(option === tab));
      renderAnswers();
    });
  }

  const clear = page.querySelector('.answers-clear');
  const confirmation = page.querySelector('#clear-answers-confirmation');
  clear.hidden = false;
  clear.addEventListener('click', () => confirmation.showModal());
  confirmation.addEventListener('close', () => {
    if (confirmation.returnValue !== 'clear') return;
    confirmation.returnValue = '';
    if (clearAnswers()) {
      status.textContent = 'A válaszaid törölve.';
      notifyAnswers();
    } else status.textContent = 'A böngésző nem tudta törölni a válaszokat.';
  });
}

observeAnswers(renderAnswers);
renderAnswers();
