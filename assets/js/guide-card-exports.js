import { copy } from './site-copy.js';
import { createReportDocument, downloadAnswerReport, printAnswerReport } from './answers-export.js';

const toast = document.createElement('div');
toast.className = 'answers-toast';
toast.setAttribute('role', 'status');
document.body.append(toast);
let toastTimer;

function cardReport(card, title) {
  const report = createReportDocument(title);
  const main = report.querySelector('main');
  const body = card.querySelector('.exercise-body') ?? card;
  const content = body.cloneNode(true);
  const answers = [...body.querySelectorAll('textarea')];
  content.querySelectorAll('textarea').forEach((field, index) => {
    const label = field.closest('label');
    const response = document.createElement('p');
    response.style.whiteSpace = 'pre-wrap';
    response.textContent = answers[index].value || copy.unansweredExport;
    label.hidden = false;
    field.replaceWith(response);
    label.replaceWith(...label.childNodes);
  });
  // Keep the sorting examples even if they have already been placed.
  for (const pool of content.querySelectorAll('.sort-pool')) {
    const examples = document.createElement('ul');
    for (const option of pool.querySelectorAll('.sort-card')) {
      const item = document.createElement('li');
      item.textContent = option.textContent;
      examples.append(item);
    }
    pool.replaceWith(examples);
  }
  content.querySelectorAll('summary, button, .guide-card-exports, .sort-zones, [role="status"], [hidden]')
    .forEach((element) => element.remove());
  for (const link of content.querySelectorAll('a[href]')) link.href = link.href;
  main.append(...content.childNodes);
  return report;
}

function plainText(node) {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent;
  if (node.nodeName === 'BR') return '\n';
  const text = [...node.childNodes].map(plainText).join('');
  if (node.nodeName === 'LI') return '• ' + text.trim() + '\n';
  if (node.matches?.('h1,h2,h3,h4,p,ul,ol,blockquote,div')) return '\n' + text.trim() + '\n';
  return text;
}

async function copyReport(report) {
  try {
    await navigator.clipboard.writeText(plainText(report.querySelector('main')).replace(/\n{3,}/g, '\n\n').trim());
    toast.textContent = copy.answersCopied;
  } catch {
    toast.textContent = copy.copyAnswersError;
  }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 2500);
}

for (const card of document.querySelectorAll('#exercise-practices .exercise, #scenario-support .scenarios > details, #polyamory-support .scenarios > details')) {
  const title = card.querySelector('.exercise-title, summary').querySelector('.exercise-title')?.textContent ??
    card.querySelector('summary').textContent.trim();
  const actions = document.createElement('div');
  actions.className = 'answers-export-actions guide-card-exports';
  for (const [label, action] of [
    [copy.copyCard, copyReport],
    [copy.downloadCard, (report) => downloadAnswerReport('<!doctype html>\n' + report.documentElement.outerHTML, title)],
    [copy.printCard, (report) => printAnswerReport('<!doctype html>\n' + report.documentElement.outerHTML)],
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => action(cardReport(card, title)));
    actions.append(button);
  }
  (card.querySelector('.exercise-body') ?? card).append(actions);
}
