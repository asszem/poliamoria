const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = (text) => text.replace(/[&<>"']/g, (character) => entities[character]);

const cardIcon = '<span class="card-icon" aria-hidden="true"></span>';

const categories = {
  all: 'Összes',
  reflection: 'Önismeret',
  calming: 'Megnyugvás',
  communication: 'Kommunikáció',
  rituals: 'Kapcsolati rituálék',
};

export function renderExercises(exercises, actions, sources, resources) {
  const resourceUrls = new Map(resources.map(({ id, url }) => [id, url]));
  const options = Object.entries(categories).map(([key, label]) =>
    `<option value="${key}">${label}</option>`).join('');

  const chips = Object.entries(categories).map(([key, label]) =>
    `<button type="button" value="${key}" aria-pressed="${key === 'all'}">${label}</button>`).join('');

  const cards = exercises.map(({ id, title, categories: tags, metadata, preview, body, fields, emotions = [], related = [], topics = [] }) => {
    const action = actions[id];
    if ((fields.length && (!Array.isArray(action) || fields.length !== action.length ||
      action.some((suggestion) => typeof suggestion !== 'string' || !suggestion.trim()))) ||
      emotions.some((emotion) => typeof action?.[emotion] !== 'string' || !action[emotion].trim())) {
      throw new Error(`Missing plan suggestion for exercise: ${id}`);
    }
    const fieldMarkup = fields.map((prompt, index) =>
      `<label class="answer-field"><span>${escape(prompt)}</span><textarea rows="3" autocomplete="off" data-action="${escape(action[index])}"></textarea></label>`
    ).join('\n');
    const emotionMarkup = emotions.map((emotion) =>
      `<label><input type="checkbox" data-action="${escape(action[emotion])}" value="${escape(emotion)}"> ${escape(emotion)}</label>`).join('\n');
    const saveControls = fields.length ? `
      <button type="button" class="save-exercise-answers" disabled hidden>A mentéshez válaszolj minden kérdésre</button>
      <p class="copy-status" role="status"></p>` : '';
    const content = body
      .replace('<!-- fields -->', () => fieldMarkup)
      .replace('<!-- emotions -->', () => `<fieldset class="emotion-list"><legend>Milyen érzések lehetnek még jelen?</legend>${emotionMarkup}</fieldset>`);
    const topicLinks = [...new Map([...(sources.get(id) ?? []), ...topics].map((link) => [link.id, link])).values()];
    const theoryLinks = related.filter((link) => resourceUrls.has(link.id));
    const otherLinks = related.filter((link) => !resourceUrls.has(link.id));
    if (!topicLinks.length || !theoryLinks.length) {
      throw new Error(`Exercise ${id} requires a related topic and external theory source.`);
    }

    const linkMarkup = ({ id: target, title: label }, href = '#' + target) =>
      `<a href="${escape(href)}">${escape(label)}</a>`;
    const relatedBlock = (type, label, links) => `
      <div data-card-type="${type}">
        ${cardIcon}
        <div><span class="related-card-label">${label}</span>${links.join('')}</div>
      </div>`;
    const references = `
      <div class="related-card-links">
        ${relatedBlock('information', 'Kapcsolódó témák', topicLinks.map((link) => linkMarkup(link)))}
        ${relatedBlock('resource', 'Kapcsolódó elmélet', theoryLinks.map((link) => linkMarkup(link, resourceUrls.get(link.id))))}
      </div>`;
    const relatedLinks = otherLinks.length ? `<ul class="related-links">${otherLinks.map((link) =>
      `<li>${linkMarkup(link)}</li>`).join('')}</ul>` : '';
    const caption = [metadata.duration, metadata.format].map(escape).join(' · ');
    return `<details class="exercise" data-card-type="exercise" id="${escape(id)}" data-categories="${tags.map(escape).join(' ')}">
      <summary>
        <h2>
          ${cardIcon}<span class="exercise-title">${escape(title)}</span>
          <span class="exercise-meta"><span class="tag">${escape(metadata.category)}</span> · ${caption}</span>
          <span class="exercise-purpose">${escape(preview)}</span>
        </h2>
      </summary>
      <div class="exercise-body">${content}${saveControls}${references}${relatedLinks}</div>
    </details>`;
  });

  return `<div class="exercise-filter" hidden>
    <div class="filter-chips" role="group" aria-label="Gyakorlatok kategóriája">${chips}</div>
    <div class="filter-select">
      <label for="exercise-category">Gyakorlatok kategóriája</label>
      <select id="exercise-category">${options}</select>
    </div>
    <div class="exercise-tools">
      <p id="exercise-count" role="status"></p>
      <a href="#exercise-plan">Ugrás a javaslataimhoz ↓</a>
    </div>
  </div>
  <div class="exercise-list">${cards.join('\n')}</div>
  <section class="exercise-plan" id="exercise-plan" aria-labelledby="plan-title" hidden>
    <h2 id="plan-title">Személyes következő lépések</h2>
    <p>Az itt megadott válaszaid alapján. Válaszd ki azt a lépést, amelyik most a legtöbbet segítene.</p>
    <p id="plan-count" role="status">Adj meg legalább egy választ, vagy jelölj be egy érzést a gyakorlatokban.</p>
    <ol id="plan-list"></ol>
    <button class="copy-plan" type="button" hidden>Javaslatok másolása</button>
    <p class="copy-status" id="plan-status" role="status"></p>
    <label class="copy-fallback" id="plan-fallback" hidden>Kijelölhető javaslatok<textarea readonly rows="8"></textarea></label>
  </section>`;
}

export function renderQuestions(groups) {
  return `<div class="question-list">${groups.map(({ title, questions }) =>
    `<details data-card-type="reflection" open><summary>${cardIcon}${escape(title)}</summary><ul>${questions.map((question) =>
      `<li>${escape(question)}</li>`).join('')}</ul></details>`
  ).join('\n')}</div>`;
}

export function renderResources(resources) {
  return `<div class="resource-list">${resources.map((resource) => {
    const [author, ...titleParts] = resource.title.split(' – ');
    const title = titleParts.join(' – ');
    return `<article id="${escape(resource.id)}" data-card-type="resource">
      <p class="resource-kind" data-kind="${escape(resource.classification)}">${escape(resource.classification)}</p>
      <h2>${cardIcon}${escape(title || author)}</h2>
      <p class="resource-type">${title ? escape(author) + ' · ' : ''}${escape(resource.type)}</p>
      <p>${escape(resource.summary)}</p>
      <p class="tag">${escape(resource.topics)}</p>
      <div><a class="resource-link" href="${escape(resource.url)}" aria-label="Forrás megnyitása: ${escape(resource.title)}">Forrás megnyitása <span aria-hidden="true">↗</span></a></div>
    </article>`;
  }).join('\n')}</div>`;
}
