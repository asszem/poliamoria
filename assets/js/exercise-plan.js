const plan = document.querySelector('#exercise-plan');
const exerciseList = document.querySelector('.exercise-list');
const list = plan.querySelector('#plan-list');
const count = plan.querySelector('#plan-count');
const copy = plan.querySelector('.copy-plan');
const status = plan.querySelector('#plan-status');
const fallback = plan.querySelector('#plan-fallback');
const output = fallback.querySelector('textarea');
let suggestions = [];

function excerpt(value) {
  const characters = Array.from(value.trim().replace(/\s+/gu, ' '));
  return characters.length > 100 ? characters.slice(0, 99).join('') + '…' : characters.join('');
}

function collectSuggestions() {
  const items = [];
  for (const exercise of exerciseList.querySelectorAll('.exercise')) {
    const title = exercise.querySelector('summary h2').firstChild.textContent.trim();
    const answer = [...exercise.querySelectorAll('.answer-field textarea')]
      .findLast((field) => field.value.trim());
    if (answer) {
      items.push({ title, context: `„${excerpt(answer.value)}”`, action: answer.dataset.action });
    }

    const emotions = [...exercise.querySelectorAll('.emotion-list input:checked')];
    if (emotions.length) {
      items.push({
        title,
        context: emotions.map((emotion) => emotion.value).join(', '),
        action: emotions.slice(0, 2).map((emotion) => emotion.dataset.action).join(' '),
      });
    }
  }
  return items;
}

function updatePlan() {
  suggestions = collectSuggestions();
  list.replaceChildren(...suggestions.map(({ title, context, action }) => {
    const item = document.createElement('li');
    const heading = document.createElement('h3');
    const note = document.createElement('p');
    const suggestion = document.createElement('p');
    heading.textContent = title;
    note.className = 'plan-context';
    note.textContent = context;
    suggestion.textContent = action;
    item.append(heading, note, suggestion);
    return item;
  }));
  const message = suggestions.length
    ? `${suggestions.length} javaslat`
    : 'Adj meg legalább egy választ, vagy jelölj be egy érzést a gyakorlatokban.';
  if (count.textContent !== message) count.textContent = message;
  copy.hidden = suggestions.length === 0;
  fallback.hidden = true;
  output.value = '';
  status.textContent = '';
}

exerciseList.addEventListener('input', (event) => {
  if (event.target.matches('.answer-field textarea, .emotion-list input')) updatePlan();
});
window.addEventListener('pageshow', updatePlan);
updatePlan();
plan.hidden = false;

copy.addEventListener('click', async () => {
  const text = [
    plan.querySelector('h2').textContent,
    ...suggestions.map(({ title, context, action }, index) =>
      `${index + 1}. ${title}\n${context}\n${action}`),
  ].join('\n\n');
  const copiedSuggestions = suggestions;
  try {
    await navigator.clipboard.writeText(text);
    if (suggestions !== copiedSuggestions) return;
    fallback.hidden = true;
    output.value = '';
    status.textContent = 'A javaslatok a vágólapra kerültek.';
  } catch {
    if (suggestions !== copiedSuggestions) return;
    output.value = text;
    fallback.hidden = false;
    status.textContent = 'A másolás nem sikerült. Az alábbi mezőből kézzel másolhatod a javaslatokat.';
    output.focus();
    output.select();
  }
});
