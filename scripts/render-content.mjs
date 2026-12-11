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

  const chips = Object.entries(categories).map(([key, label]) =>
    `<button type="button" value="${key}" aria-pressed="${key === 'all'}">${label}</button>`).join('');

  const cards = exercises.map(({ id, title, categories: tags, metadata, preview, body, fields, emotions = [], related = [] }) => {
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
    const caption = [metadata.duration, metadata.format].map(escape).join(' · ');
    return `<details class="exercise" id="${escape(id)}" data-categories="${tags.map(escape).join(' ')}">
      <summary>
        <h2>
          ${escape(title)}
          <span class="exercise-meta"><span class="tag">${escape(metadata.category)}</span> · ${caption}</span>
          <span class="exercise-purpose">${escape(preview)}</span>
        </h2>
      </summary>
      <div class="exercise-body">${content}${copyControls}${relatedLinks}</div>
    </details>`;
  });

  return `<div class="exercise-filter" hidden>
    <div class="filter-chips" role="group" aria-label="Gyakorlatok kategóriája">${chips}</div>
    <div class="filter-select">
      <label for="exercise-category">Gyakorlatok kategóriája</label>
      <select id="exercise-category">${options}</select>
    </div>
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
  return `<div class="resource-list">${resources.map((resource) => {
    const [author, ...titleParts] = resource.title.split(' – ');
    const title = titleParts.join(' – ');
    return `<article id="${escape(resource.id)}">
      <p class="resource-kind" data-kind="${escape(resource.classification)}">${escape(resource.classification)}</p>
      <h2>${escape(title || author)}</h2>
      <p class="resource-type">${title ? escape(author) + ' · ' : ''}${escape(resource.type)}</p>
      <p>${escape(resource.summary)}</p>
      <p class="tag">${escape(resource.topics)}</p>
      <div><a class="resource-link" href="${escape(resource.url)}" aria-label="Forrás megnyitása: ${escape(resource.title)}">Forrás megnyitása <span aria-hidden="true">↗</span></a></div>
    </article>`;
  }).join('\n')}</div>`;
}
