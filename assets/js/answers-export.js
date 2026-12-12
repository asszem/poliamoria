import { copy } from './site-copy.js';

function appendText(parent, tag, text) {
  const element = parent.ownerDocument.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

export function createReportDocument(title) {
  const report = document.implementation.createHTMLDocument(title);
  report.documentElement.lang = 'hu';
  const charset = report.createElement('meta');
  charset.setAttribute('charset', 'utf-8');
  report.head.prepend(charset);
  const viewport = report.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  report.head.append(viewport);
  appendText(report.head, 'style', `
    body { font: 1rem/1.5 system-ui, sans-serif; max-width: 46rem; margin: 2rem auto; padding: 0 1rem; }
    main { overflow-wrap: anywhere; }
    section { margin-block: 1.75rem; }
    .category { margin-block-end: 0; color: #444; }
    h2 { margin-block-start: 0; }
    dt { margin-block-start: .8rem; font-weight: 650; }
    dd { margin-inline-start: 0; white-space: pre-wrap; }
    .unanswered { color: #555; font-style: italic; }
    a[href] { text-decoration: underline; }
    footer {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: center;
      gap: .25rem 1rem;
      border-top: 1px solid #ccc;
      margin-top: 2rem;
      padding-top: .75rem;
      font-size: .875rem;
      text-align: center;
      overflow-wrap: anywhere;
    }
    footer p { margin: 0; }
    @media print {
      body { max-width: none; margin: 0; padding: 0; }
      h1, .category, h2, dt { break-after: avoid; }
      footer { break-inside: avoid; }
      a[href] { text-decoration: none; }
    }
  `);
  const main = report.createElement('main');
  report.body.append(main);
  appendText(main, 'h1', title);
  const footer = report.createElement('footer');
  report.body.append(footer);
  const footerTitle = appendText(footer, 'p', '');
  appendText(footerTitle, 'strong', copy.exportFooterTitle);
  const footerUrl = appendText(footer, 'p', '');
  appendText(footerUrl, 'a', copy.siteUrl).setAttribute('href', copy.siteUrl);
  return report;
}

export function replaceReportAnswerFields(source, content) {
  const answers = [...source.querySelectorAll('textarea')];
  content.querySelectorAll('textarea').forEach((field, index) => {
    const label = field.closest('label');
    const response = document.createElement('p');
    response.style.whiteSpace = 'pre-wrap';
    const answer = answers[index].value;
    response.textContent = answer.trim() ? answer : copy.unansweredExport;
    if (!answer.trim()) response.className = 'unanswered';
    label.hidden = false;
    (field.closest('.answer-placeholder-fit') ?? field).replaceWith(response);
    label.replaceWith(...label.childNodes);
  });
}

export function createAnswerReport(title, cards, unansweredLabel, singleCard = false) {
  const report = createReportDocument(title);
  const main = report.querySelector('main');
  for (const { category, name, questions } of cards) {
    const section = report.createElement('section');
    main.append(section);
    appendText(section, 'p', category).className = 'category';
    if (!singleCard) appendText(section, 'h2', name);
    const list = report.createElement('dl');
    section.append(list);
    for (const { label, answer } of questions) {
      appendText(list, 'dt', label);
      const response = appendText(list, 'dd', answer || unansweredLabel);
      if (!answer) response.className = 'unanswered';
    }
  }
  return '<!doctype html>\n' + report.documentElement.outerHTML;
}

export function downloadAnswerReport(html, title) {
  const filename = title.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'valaszaim';
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename + '.html';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function createPlainTextReport(title, cards, unansweredLabel, singleCard = false) {
  const sections = cards.map(({ category, name, questions }) => [
    category,
    singleCard ? title : name,
    '',
    questions.map(({ label, answer }) => `${label}\n${answer || unansweredLabel}`).join('\n\n'),
  ].join('\n'));
  return (singleCard ? sections : [title, ...sections]).join('\n\n');
}

export function printAnswerReport(html) {
  document.querySelector('.answers-print-frame')?.remove();
  const frame = document.createElement('iframe');
  frame.className = 'answers-print-frame';
  frame.setAttribute('aria-hidden', 'true');
  frame.tabIndex = -1;
  frame.srcdoc = html;
  frame.addEventListener('load', () => {
    const printWindow = frame.contentWindow;
    printWindow.addEventListener('afterprint', () => frame.remove(), { once: true });
    printWindow.print();
  }, { once: true });
  document.body.append(frame);
}
