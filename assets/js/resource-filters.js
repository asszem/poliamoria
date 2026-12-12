const filters = document.getElementById('resource-filters');
const buttons = [...filters.querySelectorAll('[data-resource-filter]')];
const cards = [...document.querySelectorAll('#resources .resource-list > article')].map((card) => ({
  card,
  category: card.querySelector('.resource-kind').dataset.kind,
}));

function selectFilter(selected) {
  const category = selected.dataset.resourceFilter;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const { card, category: cardCategory } of cards) {
    card.hidden = category !== '' && cardCategory !== category;
  }
}

for (const button of buttons) {
  button.addEventListener('click', () => selectFilter(button));
}
selectFilter(buttons[0]);
filters.hidden = false;
