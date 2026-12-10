const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (text) => text.replace(/[&<>"']/g, (character) => entities[character]);

const categories = {
  all: 'Összes',
  reflection: 'Önismeret',
  calming: 'Megnyugvás',
  communication: 'Kommunikáció',
  rituals: 'Kapcsolati rituálék',
};

export function renderExercises(exercises) {
  const options = Object.entries(categories).map(([key, label]) =>
    `<option value="${key}">${label}</option>`).join('');

  const cards = exercises.map(({ id, title, categories: tags, metadata, body, fields, emotions = [], related = [] }) => {
    const fieldMarkup = fields.map((prompt) =>
      `<label class="answer-field"><span>${escape(prompt)}</span><textarea rows="3" autocomplete="off"></textarea></label>`
    ).join('\n');
    const emotionMarkup = emotions.map((emotion) =>
      `<label><input type="checkbox"> ${escape(emotion)}</label>`).join('\n');
    const copyControls = fields.length ? `
      <button type="button" class="copy-answers" hidden>Válaszaim másolása</button>
      <p class="copy-status" role="status"></p>
      <label class="copy-fallback" hidden>Kijelölhető válaszok<textarea readonly rows="6"></textarea></label>` : '';
    const content = body
      .replace('<!-- fields -->', () => fieldMarkup)
      .replace('<!-- emotions -->', () => `<fieldset class="emotion-list"><legend>Milyen érzések lehetnek még jelen?</legend>${emotionMarkup}</fieldset>`);
    const relatedLinks = related.length ? `<ul class="related-links">${related.map(({ id: target, title: label }) =>
      `<li><a href="#${escape(target)}">${escape(label)}</a></li>`).join('')}</ul>` : '';
    const caption = [metadata.category, metadata.duration, metadata.format].map(escape).join(' · ');
    return `<details class="exercise" id="${escape(id)}" data-categories="${tags.map(escape).join(' ')}">
      <summary><strong>${escape(title)}</strong><span>${caption}</span></summary>
      <div class="exercise-body">${content}${copyControls}${relatedLinks}</div>
    </details>`;
  });

  return `<div class="exercise-filter" hidden>
    <label for="exercise-category">Gyakorlatok kategóriája</label>
    <select id="exercise-category">${options}</select>
    <p id="exercise-count" role="status"></p>
  </div>
  <div class="exercise-list">${cards.join('\n')}</div>`;
}

export function renderQuestions(groups) {
  return `<div class="question-list">${groups.map(({ title, questions }) =>
    `<details><summary>${escape(title)}</summary><ul>${questions.map((question) =>
      `<li>${escape(question)}</li>`).join('')}</ul></details>`
  ).join('\n')}</div>`;
}

export function renderResources(resources) {
  return `<div class="resource-list">${resources.map((resource) =>
    `<article id="${escape(resource.id)}">
      <p class="resource-kind">${escape(resource.classification)}</p>
      <h3><a href="${escape(resource.url)}">${escape(resource.title)}</a></h3>
      <p>${escape(resource.type)} · ${escape(resource.topics)}</p>
      <p>${escape(resource.summary)}</p>
    </article>`
  ).join('\n')}</div>`;
}
