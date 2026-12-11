import { clearAnswers, getAnswers, notifyAnswers, observeAnswers } from './reflection-storage.js';

const titles = JSON.parse(document.querySelector('#reflection-titles').textContent);
const trigger = document.querySelector('#my-answers-toggle');
const panel = document.querySelector('#my-answers');
const groups = panel.querySelector('.answers-groups');
const empty = panel.querySelector('.answers-empty');
const badge = trigger.querySelector('.answers-badge');
const clear = panel.querySelector('.answers-clear');
const confirmation = document.querySelector('#clear-answers-confirmation');
const status = panel.querySelector('.answers-status');

function renderAnswers() {
  const answers = getAnswers();
  badge.textContent = String(answers.length);
  badge.hidden = answers.length === 0;
  empty.hidden = answers.length > 0;
  const byCard = new Map();
  for (const { card, route, question, answer } of answers) {
    if (!byCard.has(card)) {
      const group = document.createElement('section');
      const title = document.createElement('h3');
      const list = document.createElement('ul');
      title.textContent = Object.hasOwn(titles, card) ? titles[card] : 'Önreflexiós kérdések';
      list.className = 'answers-list';
      group.append(title, list);
      byCard.set(card, { group, list });
    }

    const item = document.createElement('li');
    const link = document.createElement('a');
    const heading = document.createElement('strong');
    const response = document.createElement('span');
    link.href = new URL(`../../${route}/#${card}`, import.meta.url).href;
    heading.textContent = question;
    response.textContent = answer;
    link.append(heading, response);
    item.append(link);
    byCard.get(card).list.append(item);
  }
  groups.replaceChildren(...Array.from(byCard.values(), ({ group }) => group));
}

trigger.addEventListener('click', () => {
  renderAnswers();
  panel.showModal();
});
panel.addEventListener('close', () => trigger.focus({ preventScroll: true }));
panel.querySelector('.answers-close').addEventListener('click', () => panel.close());
groups.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  panel.close();
  const destination = new URL(link.href);
  if (destination.pathname === location.pathname) {
    const card = document.getElementById(destination.hash.slice(1));
    if (card) card.open = true;
  }
});
clear.addEventListener('click', () => confirmation.showModal());
confirmation.addEventListener('close', () => {
  if (confirmation.returnValue !== 'clear') return;
  confirmation.returnValue = '';
  if (clearAnswers()) {
    status.textContent = '';
    notifyAnswers();
    panel.close();
  } else status.textContent = 'A böngésző nem tudta törölni a válaszokat.';
});
observeAnswers(renderAnswers);
renderAnswers();
trigger.hidden = false;
