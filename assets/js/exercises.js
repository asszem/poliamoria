import './exercise-plan.js';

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

for (const button of document.querySelectorAll('.copy-answers')) {
  button.hidden = false;
  const exercise = button.closest('.exercise');
  const status = exercise.querySelector('.copy-status');
  const fallback = exercise.querySelector('.copy-fallback');
  const output = fallback.querySelector('textarea');

  button.addEventListener('click', async () => {
    const answers = Array.from(exercise.querySelectorAll('.answer-field'))
      .map((field) => ({
        prompt: field.querySelector('span').textContent,
        answer: field.querySelector('textarea').value.trim(),
      }))
      .filter(({ answer }) => answer)
      .map(({ prompt, answer }) => `${prompt}\n${answer}`)
      .join('\n\n');

    fallback.hidden = true;
    output.value = '';
    if (!answers) {
      status.textContent = 'Még nincs másolható válasz.';
      return;
    }

    try {
      await navigator.clipboard.writeText(answers);
      status.textContent = 'A válaszaid a vágólapra kerültek.';
    } catch {
      status.textContent = 'A másolás nem sikerült. Jelöld ki és másold ki a válaszaidat az alábbi mezőből.';
      output.value = answers;
      fallback.hidden = false;
      output.focus();
      output.select();
    }
  });
}
