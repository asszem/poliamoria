import { copy, message } from './site-copy.js';
import { collect, getAnswers, load, notifyAnswers, save, saveExercise } from './reflection-storage.js';

const { answerSections, catalog, examples } = JSON.parse(document.querySelector('#reflection-titles').textContent);

function fillSamples(section) {
  const savedAnswers = getAnswers();
  let success = true;
  for (const [card, { route, title, prompts }] of Object.entries(catalog)) {
    if (section && route !== section) continue;
    const saved = new Map(savedAnswers.filter((entry) => entry.card === card)
      .map(({ id, question, answer }) => [Number(id), { id, question, answer }]));
    const questions = prompts.map((question, index) => ({ id: index + 1, question }));
    const blanks = questions.filter(({ id }) =>
      examples[card]?.[id - 1]?.trim() &&
      !(route === 'exercises' ? saved.has(id) : load(card + ':answer:' + id)?.trim()));
    if (!blanks.length) continue;

    if (route === 'exercises') {
      for (const question of blanks) {
        saved.set(question.id, { ...question, answer: examples[card][question.id - 1] });
      }
      if (!saveExercise(card, title, [...saved.values()])) success = false;
    } else {
      const legacyQuestions = [...saved.values()].filter(({ id }) => !questions[id - 1]);
      if (!collect(card, route, [...questions, ...legacyQuestions].map(({ id, question }) => ({ id, question })))) {
        success = false;
        continue;
      }
      for (const { id } of blanks) {
        if (!save(card + ':answer:' + id, examples[card][id - 1])) success = false;
      }
    }
  }
  notifyAnswers();
  return success;
}

function installSampleMenu() {
  const header = document.querySelector('.site-header');
  const menu = document.createElement('div');
  if (!menu.showPopover) return;
  menu.className = 'sample-answers-menu';
  // A right click can open the popover before pointerup, which would light-dismiss it.
  menu.popover = 'manual';
  menu.setAttribute('role', 'group');
  menu.setAttribute('aria-label', copy.sampleAnswers);
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  let previousFocus;
  function close() {
    menu.hidePopover();
    previousFocus?.focus({ preventScroll: true });
  }

  const options = answerSections.map(({ id, label }) => [id, message(copy.fillSectionSamples, { section: label })]);
  options.push([null, copy.fillAllSamples]);
  for (const [section, label] of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      if (fillSamples(section)) close();
      else status.textContent = copy.saveError;
    });
    menu.append(button);
  }
  menu.append(status);
  document.body.append(menu);

  header.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    if (!menu.matches(':popover-open')) previousFocus = document.activeElement;
    const anchor = event.target.getBoundingClientRect();
    status.textContent = '';
    menu.showPopover();
    menu.style.left = Math.max(0, Math.min(event.clientX || anchor.left, innerWidth - menu.offsetWidth)) + 'px';
    menu.style.top = Math.max(0, Math.min(event.clientY || anchor.bottom, innerHeight - menu.offsetHeight)) + 'px';
    menu.querySelector('button').focus({ preventScroll: true });
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    close();
  });
  document.addEventListener('pointerdown', (event) => {
    if (menu.matches(':popover-open') && !menu.contains(event.target)) menu.hidePopover();
  });
  menu.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.hidePopover();
  });
}

installSampleMenu();
