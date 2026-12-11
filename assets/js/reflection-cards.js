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

function action(text) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  return button;
}

const fillSamples = [];
const { sections } = JSON.parse(document.querySelector('#reflection-titles').textContent);

for (const card of document.querySelectorAll('.reflection-card[id]')) {
  const count = document.createElement('span');
  count.className = 'reflection-count';
  const title = card.querySelector('summary strong');
  const titleLine = document.createElement('span');
  titleLine.className = 'reflection-title-line';
  title.replaceWith(titleLine);
  titleLine.append(title, count);
  const clear = card.querySelector('.reflection-clear');
  const status = card.querySelector('.reflection-status');
  const fields = [];

  for (const field of card.querySelectorAll('[data-reflection-answer]')) {
    const label = field.closest('label');
    const questionLabel = label.querySelector('span');
    const question = questionLabel.textContent;
    const id = field.dataset.reflectionAnswer;
    const numberedQuestion = sections[card.id] ? `${sections[card.id]}.${id}. ${question}` : question;
    questionLabel.textContent = numberedQuestion;
    const key = card.id + ':answer:' + id;
    let saved = load(key) ?? '';

    const response = document.createElement('button');
    response.type = 'button';
    response.className = 'reflection-answer';
    const prompt = document.createElement('p');
    prompt.className = 'reflection-answer-prompt';
    prompt.textContent = numberedQuestion;
    const entry = document.createElement('div');
    entry.className = 'reflection-response';
    entry.append(prompt, response);
    const actions = document.createElement('div');
    actions.className = 'answer-editor-actions';
    const done = action('Kész');
    const cancel = action('Mégse');
    const remove = action('Válasz törlése');
    actions.append(done, cancel, remove);
    label.after(actions, entry);

    function show() {
      field.value = saved;
      response.textContent = saved;
      entry.hidden = !saved.trim();
      label.hidden = !entry.hidden;
      actions.hidden = true;
      return label.hidden ? response : field;
    }

    function commit(value) {
      if (!save(key, value.trim() ? value : '')) {
        status.textContent = 'A böngésző nem tudta menteni a változtatást.';
        return false;
      }
      saved = value.trim() ? value : '';
      status.textContent = '';
      return true;
    }

    response.addEventListener('click', () => {
      entry.hidden = true;
      label.hidden = false;
      field.focus();
    });
    function openActions() {
      actions.hidden = false;
      remove.disabled = !saved.trim() && !field.value.trim();
    }
    function hideActionsOnExit(event) {
      if (event.relatedTarget !== field && !actions.contains(event.relatedTarget)) {
        actions.hidden = true;
      }
    }
    field.addEventListener('focusout', hideActionsOnExit);
    actions.addEventListener('focusout', hideActionsOnExit);
    field.addEventListener('focus', openActions);
    field.addEventListener('input', openActions);
    for (const [button, value] of [[done, () => field.value], [remove, () => '']]) {
      button.addEventListener('click', () => {
        if (!commit(value())) return;
        recordCard();
        updateClear();
        notifyAnswers();
        const control = show();
        (control === field ? card.querySelector('summary') : control).focus();
      });
    }
    cancel.addEventListener('click', () => {
      const control = show();
      (control === field ? card.querySelector('summary') : control).focus();
    });
    fields.push({ id, question, key, field, commit, show, hasAnswer: () => Boolean(saved), reset() {
      saved = '';
      show();
    } });
    show();
  }

  function recordCard() {
    const route = card.closest('main > section').id;
    const questions = fields.map(({ id, question }) => ({ id, question }));
    if (!collect(card.id, route, questions)) status.textContent = 'A böngésző nem tudta frissíteni a válaszgyűjteményt.';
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
      status.textContent = 'A kártya válaszait törölted.';
      card.querySelector('summary').focus();
    } else status.textContent = 'A böngésző nem tudta törölni az összes választ ezen a kártyán.';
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
    count.textContent = `${answered} / ${fields.length} megválaszolva`;
  }
  updateCount();
  observeAnswers(updateCount, reset);

  function openLinkedCard() {
    if (location.hash === '#' + card.id) card.open = true;
  }
  window.addEventListener('hashchange', openLinkedCard);
  openLinkedCard();
}

const sampleAction = document.createElement('button');
sampleAction.type = 'button';
sampleAction.className = 'reflection-sample-action';
sampleAction.textContent = 'Kitöltés a mintaválaszokkal';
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
