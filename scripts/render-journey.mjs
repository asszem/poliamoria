import { escape } from './render-content.mjs';

export function renderJourney(steps, copy) {
  const menu = steps.filter(({ showInMenu }) => showInMenu !== false).map(({ id, label }) => `<a href="#${id}">${escape(label)}</a>`).join('\n');

  const first = steps[0];
  const start = `<a class="start-journey" href="#${first.id}">${escape(copy.start)} ${escape(first.label)} <span aria-hidden="true">→</span></a>`;

  function chapterEnd(position) {
    if (position < 0) return '';
    const previous = steps[position - 1] ?? { id: 'home', label: copy.home };
    const next = steps[position + 1];
    return `<nav class="chapter-links" aria-label="${escape(copy.journeyNavigation)}">
      <a href="#${previous.id}"><span>${escape(copy.previous)}</span>${escape(previous.label)}</a>
      ${next ? `<a class="chapter-next" href="#${next.id}"><span>${escape(copy.next)} · ${position + 2} / ${steps.length} →</span>${escape(next.label)}</a>` :
        `<a class="chapter-next" href="#home"><span>${escape(copy.journeyEnd)}</span>${escape(copy.homeAgain)}</a>`}
    </nav>`;
  }

  return { menu, start, chapterEnd };
}
