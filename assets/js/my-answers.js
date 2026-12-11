import { copy, message } from './site-copy.js';
import { afterEditorExit, createAnswerActions, createAnswerBubble } from './answer-editor.js';
import { clearAnswerCard, clearAnswers, collect, getAnswers, notifyAnswers, observeAnswers, editAnswer } from './reflection-storage.js';

const { titles, sections, examples, catalog } = JSON.parse(document.querySelector('#reflection-titles').textContent);
const badge = document.querySelector('.answers-badge');
const page = document.querySelector('#my-answers');
const groups = page?.querySelector('.answers-groups');
const status = page?.querySelector('.answers-status');
const tabs = [...(page?.querySelectorAll('[data-answers-view]') ?? [])];

let cardToClear = null;
const expandedQuestions = new Set();
let activeTab = tabs[0];

function sourceUrl(route, anchor) {
  const chapter = route === 'reflection' ? 'exercises' : route;
  return new URL(`../../${chapter}/${anchor ? '#' + anchor : ''}`, import.meta.url).href;
}

function createAnswer({ card, route, id, question, answer, title }) {
  const item = document.createElement('li');
  const label = document.createElement('label');
  const number = catalog[card]?.numbers?.[id - 1] ?? (sections[card] ? `${sections[card]}.${id}` : '');
  label.textContent = number ? `${number}. ${question}` : question;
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
        status.textContent = copy.saveAnswerError;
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
  const count = String(allAnswers.length);
  if (badge.textContent !== count) badge.textContent = count;
  badge.hidden = allAnswers.length === 0;
  try {
    sessionStorage.setItem(badge.id, count);
  } catch {
    // Saving the count for the next page is optional.
  }
  if (!page) return;

  const view = activeTab.dataset.answersView;
  const matchesView = (route) => view === 'all' || route === view;
  const answers = allAnswers.filter(({ card, route }) => matchesView(catalog[card]?.route ?? route));
  const total = Object.values(catalog).reduce((sum, { route, prompts }) =>
    sum + (matchesView(route) ? prompts.length : 0), 0);
  const answered = answers.filter(({ card, id }) => catalog[card]?.prompts[id - 1] !== undefined).length;
  const empty = page.querySelector('.answers-empty');
  empty.hidden = answers.length > 0;
  empty.textContent = copy.emptyAnswers;
  const returnLink = page.querySelector('.answers-return');
  const sourceTab = view === 'all' ? tabs[1] : activeTab;
  const source = sourceTab.dataset.answersView;
  returnLink.href = sourceUrl(source, source === 'reflection' ? source : '');
  returnLink.textContent = message(copy.backToAnswerSource, { section: sourceTab.textContent });
  page.querySelector('.answers-count').textContent = message(
    answered === answers.length && total ? copy.answerProgress : copy.savedAnswerCount,
    { answers: answers.length, total },
  );
  const progress = page.querySelector('.answers-progress');
  progress.max = total || 1;
  progress.value = answered;
  progress.hidden = total === 0;

  const answeredCards = new Set(answers.map(({ card }) => card));
  const answeredKeys = new Set(answers.map(({ card, id }) => `${card}:${id}`));
  if (expandedQuestions.size) {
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
      source.href = sourceUrl(catalog[card]?.route ?? answer.route, card);
      source.className = 'answers-jump';
      source.textContent = copy.jumpToCard;
      const name = catalog[card]?.title ?? answer.title ?? titles[card] ?? copy.reflectionLabel;
      source.setAttribute('aria-label', message(copy.jumpToNamedCard, { name }));
      title.textContent = sections[card] && !catalog[card]?.numbers ? `${sections[card]}. ${name}` : name;
      const answeredCount = allAnswers.filter((entry) => entry.card === card).length;
      const questionCount = catalog[card]?.prompts.length ?? answeredCount;
      const count = document.createElement('span');
      count.className = 'reflection-count';
      count.textContent = message(copy.cardAnswerCount, { answered: answeredCount, total: questionCount });
      title.append(count, source);
      list.className = 'answers-list';
      const clearCard = document.createElement('button');
      clearCard.type = 'button';
      clearCard.className = 'reflection-clear answers-card-clear';
      clearCard.textContent = copy.clearGroup;
      clearCard.addEventListener('click', () => openClearConfirmation(answer));
      group.append(title, list);
      const actions = document.createElement('div');
      actions.className = 'answers-card-actions';
      actions.append(clearCard);
      const hasUnanswered = catalog[card]?.prompts.some((_, index) =>
        !answeredKeys.has(`${card}:${index + 1}`));
      if (hasUnanswered) {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'answers-show-unanswered';
        toggle.textContent = copy.showUnanswered;
        toggle.setAttribute('aria-pressed', String(expandedQuestions.has(card)));
        toggle.addEventListener('click', () => {
          if (expandedQuestions.has(card)) expandedQuestions.delete(card);
          else expandedQuestions.add(card);
          renderAnswers();
          groups.querySelector(`[data-card="${card}"] .answers-show-unanswered`)?.focus({ preventScroll: true });
        });
        actions.append(toggle);
      } else {
        expandedQuestions.delete(card);
      }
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
  dialog.querySelector('h2').textContent = answer ? copy.confirmClearGroup : copy.confirmClearAll;
  dialog.querySelector('p').textContent = answer
    ? copy.clearGroupDescription
    : copy.clearAllDescription;
  dialog.showModal();
}

if (page) {
  function selectTab(tab) {
    activeTab = tab;
    for (const option of tabs) option.setAttribute('aria-pressed', String(option === tab));
  }
  function syncHash() {
    selectTab(tabs.find((tab) => tab.id && location.hash === '#' + tab.id) ?? tabs[0]);
  }
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      if (tab === activeTab) return;
      selectTab(tab);
      history.replaceState(history.state, '', tab.id ? '#' + tab.id : location.pathname + location.search);
      renderAnswers();
    });
  }
  syncHash();
  window.addEventListener('hashchange', () => {
    syncHash();
    renderAnswers();
  });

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
      status.textContent = cardToClear ? copy.cardCleared : copy.answersCleared;
      notifyAnswers();
      clear.focus({ preventScroll: true });
    } else status.textContent = copy.clearAnswersError;
  });
}

observeAnswers(renderAnswers);
renderAnswers();
