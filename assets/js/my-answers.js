import { copy, message } from './site-copy.js';
import { afterEditorExit, createAnswerActions, createAnswerBubble } from './answer-editor.js';
import { clearAnswerCard, clearAnswers, collect, getAnswers, notifyAnswers, observeAnswers, editAnswer } from './reflection-storage.js';

const { titles, sections, examples, catalog } = JSON.parse(document.querySelector('#reflection-titles').textContent);
const badge = document.querySelector('.answers-badge');
const page = document.querySelector('#my-answers');
const groups = page?.querySelector('.answers-groups');
const status = page?.querySelector('.answers-status');
const tabs = [...(page?.querySelectorAll('[data-answers-view]') ?? [])];
const summarySection = page?.querySelector('.answers-summary-section');
const summaryLink = summarySection?.querySelector('a');
const sectionToggle = page?.querySelector('.answers-section-toggle');
const clear = page?.querySelector('.answers-clear');
const clearAllLabel = clear?.textContent;

let cardToClear = null;
let sectionToClear = null;
const expandedQuestions = new Set();
let activeTab = tabs[0];

function answerSection({ card, route }) {
  return catalog[card]?.route ?? route;
}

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
        if (focus) (groups.querySelector('.answers-response') ?? activeTab).focus();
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
  const answers = allAnswers.filter((answer) => matchesView(answerSection(answer)));
  summarySection.hidden = view === 'all';
  if (!summarySection.hidden) {
    summaryLink.href = sourceUrl(view, view === 'reflection' ? view : '');
    summaryLink.textContent = activeTab.textContent;
  }
  clear.textContent = view === 'all' ? clearAllLabel : copy.clearSection;
  clear.disabled = view !== 'all' && answers.length === 0;
  const cardsInView = Object.entries(catalog).filter(([, { route }]) => matchesView(route));
  const total = cardsInView.reduce((sum, [, { prompts }]) => sum + prompts.length, 0);
  const answered = answers.filter(({ card, id }) => catalog[card]?.prompts[id - 1] !== undefined).length;
  page.querySelector('.answers-count').textContent = message(
    answered === answers.length && total ? copy.answerProgress : copy.savedAnswerCount,
    { answers: answers.length, total },
  );
  const progress = page.querySelector('.answers-progress');
  progress.max = total || 1;
  progress.value = answered;
  progress.hidden = total === 0;

  const answeredKeys = new Set(answers.map(({ card, id }) => `${card}:${id}`));
  const unansweredCards = new Set();
  for (const [card, { route, title, prompts }] of cardsInView) {
    const unanswered = prompts
      .map((question, index) => ({ id: index + 1, question }))
      .filter(({ id }) => !answeredKeys.has(`${card}:${id}`));
    if (!unanswered.length) {
      expandedQuestions.delete(card);
      continue;
    }
    unansweredCards.add(card);
    if (expandedQuestions.has(card)) {
      for (const { id, question } of unanswered) answers.push({ card, route, title, id, question, answer: '' });
    }
  }

  const allUnansweredShown = [...unansweredCards].every((card) => expandedQuestions.has(card));
  sectionToggle.hidden = unansweredCards.size === 0;
  sectionToggle.textContent = allUnansweredShown ? copy.hideUnanswered : copy.showUnanswered;
  sectionToggle.onclick = () => {
    for (const card of unansweredCards) {
      if (allUnansweredShown) expandedQuestions.delete(card);
      else expandedQuestions.add(card);
      // Showing questions also reveals them in any collapsed cards.
      if (!allUnansweredShown) {
        const group = groups.querySelector(`[data-card="${card}"]`);
        if (group) group.open = true;
      }
    }
    renderAnswers();
  };
  const empty = page.querySelector('.answers-empty');
  empty.hidden = answers.length > 0;
  empty.textContent = copy.emptyAnswers;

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
      title.append(count);
      list.className = 'answers-list';
      group.append(title, list);
      const actions = document.createElement('div');
      actions.className = 'answers-card-actions';
      actions.append(source);
      if (answeredCount) {
        const clearCard = document.createElement('button');
        clearCard.type = 'button';
        clearCard.className = 'reflection-clear answers-card-clear';
        clearCard.textContent = copy.clearGroup;
        clearCard.addEventListener('click', () => openClearConfirmation(answer));
        actions.append(clearCard);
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
  sectionToClear = !answer && activeTab.dataset.answersView !== 'all' ? activeTab : null;
  const dialog = page.querySelector('#clear-answers-confirmation');
  const title = dialog.querySelector('#clear-answers-title');
  const description = dialog.querySelector('p');
  if (answer) {
    title.textContent = copy.confirmClearGroup;
    description.textContent = copy.clearGroupDescription;
  } else if (sectionToClear) {
    title.textContent = copy.confirmClearSection;
    description.textContent = message(copy.clearSectionDescription, { section: sectionToClear.textContent });
  } else {
    title.textContent = copy.confirmClearAll;
    description.textContent = copy.clearAllDescription;
  }
  dialog.showModal();
}

function clearSectionAnswers(section) {
  const cards = new Map(getAnswers().filter((answer) => answerSection(answer) === section)
    .map((answer) => [answer.card, answer]));
  let success = true;
  for (const [card, answer] of cards) {
    if (clearAnswerCard(answer)) expandedQuestions.delete(card);
    else success = false;
  }
  return success;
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

  const confirmation = page.querySelector('#clear-answers-confirmation');
  clear.hidden = false;
  clear.addEventListener('click', () => openClearConfirmation());
  confirmation.addEventListener('close', () => {
    if (confirmation.returnValue !== 'clear') return;
    confirmation.returnValue = '';
    let removed;
    let clearedMessage;
    if (cardToClear) {
      removed = clearAnswerCard(cardToClear);
      if (removed) expandedQuestions.delete(cardToClear.card);
      clearedMessage = copy.cardCleared;
    } else if (sectionToClear) {
      removed = clearSectionAnswers(sectionToClear.dataset.answersView);
      clearedMessage = copy.sectionAnswersCleared;
    } else {
      removed = clearAnswers();
      if (removed) expandedQuestions.clear();
      clearedMessage = copy.answersCleared;
    }
    status.textContent = removed ? clearedMessage : copy.clearAnswersError;
    notifyAnswers();
    (clear.disabled ? activeTab : clear).focus({ preventScroll: true });
  });
}

observeAnswers(renderAnswers);
renderAnswers();
