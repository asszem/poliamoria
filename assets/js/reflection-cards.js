import { collect, load, notifyAnswers, observeAnswers, save } from './reflection-storage.js';

for (const card of document.querySelectorAll('.reflection-card[id]')) {
  const next = card.querySelector('.reflection-continue');
  const status = card.querySelector('.reflection-status');
  const reviewKey = card.id + ':review';
  const fields = [];

  for (const field of card.querySelectorAll('[data-reflection-answer]')) {
    const label = field.closest('label');
    const question = label.querySelector('span').textContent;
    const answerKey = card.id + ':answer:' + field.dataset.reflectionAnswer;
    field.value = load(answerKey) ?? '';

    const answer = document.createElement('button');
    answer.type = 'button';
    answer.className = 'reflection-answer';
    const prompt = document.createElement('p');
    prompt.className = 'reflection-answer-prompt';
    prompt.textContent = question;
    answer.setAttribute('aria-description', question);
    const entry = document.createElement('div');
    entry.className = 'reflection-response';
    entry.append(prompt, answer);
    entry.hidden = true;

    const done = document.createElement('button');
    done.type = 'button';
    done.className = 'reflection-done';
    done.textContent = 'Kész';
    done.hidden = true;
    label.after(done, entry);

    function showAnswer() {
      const hasAnswer = Boolean(field.value.trim());
      answer.textContent = field.value;
      label.hidden = hasAnswer;
      done.hidden = true;
      entry.hidden = !hasAnswer;
      return hasAnswer ? answer : field;
    }

    answer.addEventListener('click', () => {
      entry.hidden = true;
      label.hidden = false;
      done.hidden = false;
      field.focus();
    });
    done.addEventListener('click', () => {
      const visibleControl = showAnswer();
      notifyAnswers();
      visibleControl.focus();
    });
    field.addEventListener('input', () => {
      if (next.hidden && field.value.trim()) done.hidden = false;
      const saved = save(answerKey, field.value);
      const text = saved ? '' : 'A böngésző nem tudta menteni ezt a választ. A lapon továbbra is láthatod.';
      if (status.textContent !== text) status.textContent = text;
    });
    fields.push({
      showAnswer, id: field.dataset.reflectionAnswer, question,
      reset() {
        field.value = '';
        entry.hidden = true;
        label.hidden = false;
        done.hidden = true;
      },
    });
  }

  function showReview() {
    const controls = fields.map(({ showAnswer }) => showAnswer());
    next.hidden = true;
    return controls;
  }
  function recordCard() {
    const route = card.closest('main > section').id;
    const questions = fields.map(({ id, question }) => ({ id, question }));
    return collect(card.id, route, questions);
  }

  next.addEventListener('click', () => {
    const saved = save(reviewKey, '1') && recordCard();
    if (!saved) status.textContent = 'A böngésző nem tudta hozzáadni a válaszokat a gyűjteményhez.';
    notifyAnswers();
    const [firstControl] = showReview();
    firstControl?.focus();
  });
  if (load(reviewKey) === '1') {
    recordCard();
    showReview();
    notifyAnswers();
  } else next.hidden = false;

  function reset() {
    for (const field of fields) field.reset();
    next.hidden = false;
    status.textContent = '';
  }
  observeAnswers(() => {}, reset);

  function openLinkedCard() {
    if (location.hash === '#' + card.id) card.open = true;
  }
  window.addEventListener('hashchange', openLinkedCard);
  openLinkedCard();
}
