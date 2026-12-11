import { afterEditorExit, createAnswerActions, createAnswerBubble } from './answer-editor.js';
import { clearAnswerCard, clearAnswers, collect, getAnswers, notifyAnswers, observeAnswers, editAnswer } from './reflection-storage.js';

const { titles, sections, total, examples, catalog } = JSON.parse(document.querySelector('#reflection-titles').textContent);
const badge = document.querySelector('.answers-badge');
const page = document.querySelector('#my-answers');
const groups = page?.querySelector('.answers-groups');
const status = page?.querySelector('.answers-status');

let cardToClear = null;
const expandedQuestions = new Set();
let view = location.hash === '#exercise-answers' ? 'exercises' : 'reflection';

function createAnswer({ card, route, id, question, answer, title }) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  label.textContent = sections[card] ? `${sections[card]}.${id}. ${question}` : question;
  const { button: response, text } = createAnswerBubble(label.textContent, answer);
  response.classList.add('answers-response');
  function openEditor(focus) {
    const form = document.createElement('form');
    const field = document.createElement('textarea');
    field.id = `saved-answer-${card}-${id}`;
    field.rows = 3;
    field.value = answer;
    label.htmlFor = field.id;

    const { actions, done, cancel, remove } = createAnswerActions();
    done.type = 'submit';
    field.placeholder = examples[card]?.[id - 1] ?? '';
    form.append(label, field, actions);
    remove.addEventListener('click', () => {
      field.value = '';
      form.requestSubmit();
    });
    response.replaceWith(form);
    if (focus) field.focus();

    cancel.addEventListener('click', () => {
      if (!answer) {
        field.value = '';
        field.focus();
        return;
      }
      closed = true;
      label.removeAttribute('for');
      form.replaceWith(response);
      response.focus();
    });
    let closed = false;
    function saveEdit(focus) {
      if (closed) return;
      const value = field.value.trim() ? field.value : '';
      if (!value && !answer) {
        if (focus) field.focus();
        return;
      }
      const isNew = !answer && Boolean(value);
      const prompts = catalog[card]?.prompts;
      const ready = !isNew || route === 'exercises' || !prompts ||
        collect(card, route, prompts.map((question, index) => ({ id: index + 1, question })));
      if (value !== answer && (!ready || !editAnswer({ card, route, id, question, title }, value))) {
        status.textContent = 'A böngésző nem tudta menteni a választ.';
        return;
      }
      closed = true;
      if (!value || isNew) {
        notifyAnswers();
        if (focus) (groups.querySelector('.answers-response') ?? page.querySelector('.answers-return')).focus();
        return;
      }
      answer = value;
      text.textContent = value;
      label.removeAttribute('for');
      form.replaceWith(response);
      if (focus) response.focus();
    }
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      saveEdit(true);
    });
    form.addEventListener('focusout', (event) => {
      if (!form.contains(event.relatedTarget)) {
        afterEditorExit(() => {
          if (!form.contains(document.activeElement)) saveEdit(false);
        });
      }
    });
  }
  response.addEventListener('click', () => openEditor(true));
  item.append(response);
  if (!answer) openEditor(false);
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
  empty.textContent = exerciseView ? 'Még nincs mentett gyakorlatválasz.' : 'Még nincs mentett önismereti válasz.';
  const returnLink = page.querySelector('.answers-return');
  returnLink.href = exerciseView ? '../exercises/' : '../understanding/';
  returnLink.textContent = exerciseView ? 'Vissza a gyakorlatokhoz' : 'Vissza az önismereti kérdésekhez';
  page.querySelector('.answers-count').textContent = exerciseView ? `${answers.length} mentett gyakorlatválasz` : `${answers.length} / ${total} kérdés megválaszolva`;
  const progress = page.querySelector('.answers-progress');
  progress.max = total || 1;
  progress.value = answers.length;
  progress.hidden = exerciseView || total === 0;

  const answeredCards = new Set(answers.map(({ card }) => card));
  if (expandedQuestions.size) {
    const answeredKeys = new Set(answers.map(({ card, id }) => `${card}:${id}`));
    for (const [card, { route, title, prompts }] of Object.entries(catalog)) {
      if (!expandedQuestions.has(card) || !answeredCards.has(card)) continue;
      for (const [index, question] of prompts.entries()) {
        const id = index + 1;
        if (!answeredKeys.has(`${card}:${id}`)) answers.push({ card, route, title, id, question, answer: '' });
      }
    }
  }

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
      const sourceRoute = answer.route === 'reflection' ? 'exercises' : answer.route;
      source.href = new URL(`../../${sourceRoute}/#${card}`, import.meta.url).href;
      source.className = 'answers-jump';
      source.textContent = 'Ugrás a kártyához';
      const name = exerciseView ? answer.title : titles[card] ?? 'Önismereti kérdések';
      source.setAttribute('aria-label', `Ugrás a kártyához: ${name}`);
      title.textContent = sections[card] ? `${sections[card]}. ${name}` : name;
      const answeredCount = allAnswers.filter((entry) => entry.card === card).length;
      const questionCount = catalog[card]?.prompts.length ?? answeredCount;
      const count = document.createElement('span');
      count.className = 'reflection-count';
      count.textContent = `${answeredCount} / ${questionCount} megválaszolva`;
      title.append(count, source);
      list.className = 'answers-list';
      const clearCard = document.createElement('button');
      clearCard.type = 'button';
      clearCard.className = 'reflection-clear answers-card-clear';
      clearCard.textContent = 'A kártya összes válaszának törlése';
      clearCard.addEventListener('click', () => openClearConfirmation(answer));
      group.append(title, list);
      const actions = document.createElement('div');
      actions.className = 'answers-card-actions';
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'answers-show-unanswered';
      toggle.textContent = 'Megválaszolatlan kérdések megjelenítése';
      toggle.setAttribute('aria-pressed', String(expandedQuestions.has(card)));
      toggle.disabled = !expandedQuestions.has(card) && answeredCount >= questionCount;
      toggle.addEventListener('click', () => {
        if (expandedQuestions.has(card)) expandedQuestions.delete(card);
        else expandedQuestions.add(card);
        renderAnswers();
        groups.querySelector(`[data-card="${card}"] .answers-show-unanswered`)?.focus({ preventScroll: true });
      });
      actions.append(clearCard, toggle);
      group.append(actions);
      byCard.set(card, { group, list });
    }
    byCard.get(card).list.append(createAnswer(answer));
  }
  groups.replaceChildren(...Array.from(byCard.values(), ({ group }) => group));
}

function openClearConfirmation(answer = null) {
  cardToClear = answer;
  const dialog = page.querySelector('#clear-answers-confirmation');
  dialog.querySelector('h2').textContent = answer ? 'Törlöd a kártya összes válaszát?' : 'Törlöd az összes válaszodat?';
  dialog.querySelector('p').textContent = answer
    ? 'A kártya mentett válaszai törlődnek ebből a böngészőből.'
    : 'A mentett önismereti és gyakorlatválaszaid törlődnek ebből a böngészőből.';
  dialog.showModal();
}

if (page) {
  const tabs = page.querySelectorAll('[data-answers-view]');
  for (const tab of tabs) {
    tab.setAttribute('aria-pressed', String(tab.dataset.answersView === view));
    tab.addEventListener('click', () => {
      view = tab.dataset.answersView;
      for (const option of tabs) option.setAttribute('aria-pressed', String(option === tab));
      renderAnswers();
    });
  }

  const clear = page.querySelector('.answers-clear');
  const confirmation = page.querySelector('#clear-answers-confirmation');
  clear.hidden = false;
  clear.addEventListener('click', () => openClearConfirmation());
  confirmation.addEventListener('close', () => {
    if (confirmation.returnValue !== 'clear') return;
    confirmation.returnValue = '';
    const removed = cardToClear ? clearAnswerCard(cardToClear) : clearAnswers();
    if (removed) {
      if (cardToClear) expandedQuestions.delete(cardToClear.card);
      else expandedQuestions.clear();
      status.textContent = cardToClear ? 'A kártya válaszait törölted.' : 'A válaszaid törölve.';
      notifyAnswers();
      clear.focus({ preventScroll: true });
    } else status.textContent = 'A böngésző nem tudta törölni a válaszokat.';
  });
}

observeAnswers(renderAnswers);
renderAnswers();
