const tablist = document.querySelector('.exercise-tabs');
const tabs = [...tablist.querySelectorAll('button')];
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

tablist.setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => {
    activate(index);
    history.replaceState(history.state, '', '#' + panels[index].id);
  });
});

function activate(index) {
  tabs.forEach((tab, position) => {
    const active = position === index;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[position].hidden = !active;
  });
}

function syncHash() {
  const target = document.getElementById(location.hash.slice(1));
  const index = panels.findIndex((panel) => panel.contains(target));
  activate(index < 0 ? 0 : index);
  if (index >= 0) requestAnimationFrame(() => target.scrollIntoView());
}

tablist.addEventListener('keydown', (event) => {
  const current = tabs.indexOf(event.target);
  const last = tabs.length - 1;
  const destinations = {
    ArrowLeft: current === 0 ? last : current - 1,
    ArrowRight: current === last ? 0 : current + 1,
    Home: 0,
    End: last,
  };
  if (current < 0 || !Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  const next = tabs[destinations[event.key]];
  next.click();
  next.focus();
});

window.addEventListener('hashchange', syncHash);
syncHash();
tablist.hidden = false;
