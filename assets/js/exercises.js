import './exercise-plan.js';
import { getAnswers, notifyAnswers, saveExercise } from './reflection-storage.js';

const filter = document.querySelector('#exercise-category');
const chips = document.querySelectorAll('.filter-chips button');
const count = document.querySelector('#exercise-count');
const exercises = Array.from(document.querySelectorAll('.exercise'));

function applyFilter() {
  let visible = 0;
  for (const exercise of exercises) {
    const categories = exercise.dataset.categories.split(' ');
    exercise.hidden = filter.value !== 'all' && !categories.includes(filter.value);
    visible += Number(!exercise.hidden);
  }
  for (const chip of chips) {
    chip.setAttribute('aria-pressed', String(chip.value === filter.value));
  }
  count.textContent = `${visible} gyakorlat`;
}

function openLinkedExercise() {
  const exercise = exercises.find((card) => `#${card.id}` === location.hash);
  if (!exercise) return;

  if (exercise.hidden) {
    filter.value = 'all';
    applyFilter();
  }

  exercise.open = true;
  exercise.scrollIntoView();
}

filter.closest('.exercise-filter').hidden = false;
filter.addEventListener('change', applyFilter);
for (const chip of chips) {
  chip.addEventListener('click', () => {
    filter.value = chip.value;
    applyFilter();
  });
}
window.addEventListener('hashchange', openLinkedExercise);
document.querySelector('main').addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link?.hash === location.hash) openLinkedExercise();
});
applyFilter();
openLinkedExercise();

const stored = getAnswers().filter(({ route }) => route === 'exercises');
for (const button of document.querySelectorAll('.save-exercise-answers')) {
  const exercise = button.closest('.exercise');
  const status = exercise.querySelector('.copy-status');
  const title = exercise.querySelector('.exercise-title').textContent;
  const fields = [...exercise.querySelectorAll('.answer-field textarea')];

  function updateButton() {
    button.disabled = fields.some((field) => !field.value.trim());
    button.textContent = button.disabled
      ? 'A mentéshez válaszolj minden kérdésre'
      : 'Válaszaim mentése';
  }

  for (const [index, field] of fields.entries()) {
    const saved = stored.find(({ card, id }) => card === exercise.id && id === index + 1);
    if (saved) {
      field.value = saved.answer;
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }
    field.addEventListener('input', () => {
      status.textContent = '';
      updateButton();
    });
  }
  updateButton();
  button.hidden = false;
  button.addEventListener('click', () => {
    updateButton();
    if (button.disabled) return;
    const questions = fields.map((field, index) => ({
      id: index + 1,
      question: field.closest('label').querySelector('span').textContent,
      answer: field.value.trim(),
    }));
    if (saveExercise(exercise.id, title, questions)) {
      status.textContent = 'A válaszokat megtalálod a Válaszaim menüben.';
      notifyAnswers();
    } else status.textContent = 'A böngésző nem tudta menteni a válaszokat.';
  });
}
