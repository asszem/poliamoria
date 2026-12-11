import { copy, message } from './site-copy.js';
import { afterEditorExit, createAnswerActions, createAnswerBubble } from './answer-editor.js';
import { collect, load, notifyAnswers, observeAnswers, save } from './reflection-storage.js';

const intro = document.querySelector('.reflection-intro');
if (intro) {
  const button = intro.querySelector('.reflection-intro-dismiss');
  const key = 'intro-dismissed';
  const heading = intro.nextElementSibling;
  if (performance.getEntriesByType('navigation')[0]?.type === 'reload') save(key, '');
  intro.hidden = load(key) === '1';
  button.hidden = false;

  button.addEventListener('click', () => {
    save(key, '1');
    intro.hidden = true;
    heading.focus();
  });
  observeAnswers(() => {}, () => { intro.hidden = false; });
}

const fillSamples = [];
const { sections, catalog } = JSON.parse(document.querySelector('#reflection-titles').textContent);

for (const card of document.querySelectorAll('.reflection-card[id]')) {
  const count = document.createElement('span');
  count.className = 'reflection-count';
  const title = card.querySelector('summary strong');
  const icon = card.querySelector('summary .card-icon');
  const titleLine = document.createElement('span');
  titleLine.className = 'reflection-title-line';
  title.replaceWith(titleLine);
  titleLine.append(title, count, icon);
  const clear = card.querySelector('.reflection-clear');
  const status = card.querySelector('.reflection-status');
  const fields = [];

  for (const field of card.querySelectorAll('[data-reflection-answer]')) {
    const label = field.closest('label');
    const questionLabel = label.querySelector('span');
    const question = questionLabel.textContent;
    const id = field.dataset.reflectionAnswer;
    const number = catalog[card.id]?.numbers?.[id - 1] ??
      (sections[card.id] ? `${sections[card.id]}.${id}` : '');
    const numberedQuestion = number ? `${number}. ${question}` : question;
    questionLabel.textContent = numberedQuestion;
    const key = card.id + ':answer:' + id;
    let saved = load(key) ?? '';

    const { button: entry, text: response } = createAnswerBubble(numberedQuestion);
    entry.classList.add('reflection-response');
    response.classList.add('reflection-answer');
    const { actions, done, cancel, remove } = createAnswerActions();
    label.after(actions, entry);

    function show() {
      field.value = saved;
      response.textContent = saved;
      entry.hidden = !saved.trim();
      label.hidden = !entry.hidden;
      actions.hidden = true;
      return label.hidden ? entry : field;
    }

    function commit(value) {
      if (!save(key, value.trim() ? value : '')) {
        status.textContent = copy.editError;
        return false;
      }
      saved = value.trim() ? value : '';
      status.textContent = '';
      return true;
    }

    entry.addEventListener('click', () => {
      entry.hidden = true;
      label.hidden = false;
      field.focus();
    });
    function openActions() {
      actions.hidden = false;
      remove.disabled = !saved.trim() && !field.value.trim();
    }
    function saveEdit(value, focus) {
      if (!commit(value)) return;
      recordCard();
      updateClear();
      notifyAnswers();
      const control = show();
      if (focus) (control === field ? card.querySelector('summary') : control).focus();
    }
    function commitOnExit(event) {
      if (event.relatedTarget === field || actions.contains(event.relatedTarget) || actions.hidden) return;
      afterEditorExit(() => {
        if (actions.hidden || document.activeElement === field || actions.contains(document.activeElement)) return;
        if (field.value !== saved) saveEdit(field.value, false);
        else show();
      });
    }
    field.addEventListener('focusout', commitOnExit);
    actions.addEventListener('focusout', commitOnExit);
    field.addEventListener('focus', openActions);
    field.addEventListener('input', openActions);
    done.addEventListener('click', () => saveEdit(field.value, true));
    remove.addEventListener('click', () => saveEdit('', true));
    cancel.addEventListener('click', () => {
      const control = show();
      (control === field ? card.querySelector('summary') : control).focus();
    });
    fields.push({ id, question, key, field, commit, show, hasAnswer: () => Boolean(saved), sync() {
      const current = load(key) ?? '';
      if (current === saved) return;
      const hasDraft = field.value !== saved;
      saved = current;
      if (!hasDraft) show();
    }, reset() {
      saved = '';
      show();
    } });
    show();
  }

  function recordCard() {
    const route = card.closest('section[id]').id;
    const questions = fields.map(({ id, question }) => ({ id, question }));
    if (!collect(card.id, route, questions)) status.textContent = copy.collectionError;
  }

  function updateClear() {
    clear.hidden = !fields.some(({ hasAnswer }) => hasAnswer());
  }

  function reset() {
    for (const field of fields) field.reset();
    status.textContent = '';
    updateClear();
  }

  clear.addEventListener('click', () => {
    const keys = [...fields.map(({ key }) => key), card.id + ':review', 'collected:' + card.id];
    if (keys.map((key) => save(key, '')).every(Boolean)) {
      reset();
      status.textContent = copy.cardCleared;
      card.querySelector('summary').focus();
    } else status.textContent = copy.clearReflectionError;
    notifyAnswers();
  });

  fillSamples.push(() => {
    for (const { field, commit, show } of fields) {
      if (field.placeholder && commit(field.placeholder)) show();
    }
    recordCard();
    updateClear();
  });

  if (fields.some(({ hasAnswer }) => hasAnswer())) recordCard();
  updateClear();
  function updateCount() {
    const answered = fields.filter(({ key }) => load(key)?.trim()).length;
    count.textContent = message(copy.cardAnswerCount, { answered, total: fields.length });
    card.classList.toggle('is-complete', fields.length > 0 && answered === fields.length);
  }
  updateCount();
  observeAnswers(() => {
    for (const field of fields) field.sync();
    updateCount();
    updateClear();
  }, reset);

  function openLinkedCard() {
    if (location.hash === '#' + card.id) card.open = true;
  }
  window.addEventListener('hashchange', openLinkedCard);
  openLinkedCard();
}

if (document.querySelector('[data-reflection-answer][placeholder]')) {
  const sampleAction = document.createElement('button');
  sampleAction.type = 'button';
  sampleAction.className = 'reflection-sample-action';
  sampleAction.textContent = copy.debugSamples;
  sampleAction.hidden = true;
  document.body.append(sampleAction);

  let previousFocus = null;
  document.addEventListener('contextmenu', (event) => {
    if (event.target.closest('textarea, input, [contenteditable="true"]')) {
      sampleAction.hidden = true;
      return;
    }
    event.preventDefault();
    previousFocus = document.activeElement;
    sampleAction.hidden = false;
    const anchor = event.target.getBoundingClientRect();
    const x = event.clientX || anchor.left;
    const y = event.clientY || anchor.bottom;
    sampleAction.style.left = Math.max(0, Math.min(x, innerWidth - sampleAction.offsetWidth)) + 'px';
    sampleAction.style.top = Math.max(0, Math.min(y, innerHeight - sampleAction.offsetHeight)) + 'px';
    sampleAction.focus({ preventScroll: true });
  });

  function closeSampleAction() {
    sampleAction.hidden = true;
    previousFocus?.focus({ preventScroll: true });
  }

  sampleAction.addEventListener('click', () => {
    for (const fill of fillSamples) fill();
    notifyAnswers();
    closeSampleAction();
  });
  sampleAction.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSampleAction();
  });
  document.addEventListener('pointerdown', (event) => {
    if (event.target !== sampleAction) sampleAction.hidden = true;
  });
  sampleAction.addEventListener('blur', () => { sampleAction.hidden = true; });
}
