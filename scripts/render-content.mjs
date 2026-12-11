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

export function renderExercises(exercises, sources, resources) {
  const resourceUrls = new Map(resources.map(({ id, url }) => [id, url]));
  const options = Object.entries(categories).map(([key, label]) =>
    `<option value="${key}">${label}</option>`).join('');

  const chips = Object.entries(categories).map(([key, label]) =>
    `<button type="button" value="${key}" aria-pressed="${key === 'all'}">${label}</button>`).join('');

  const cards = exercises.map(({ id, title, categories: tags, metadata, preview, body, fields, examples = [], related = [], topics = [] }) => {
    const fieldMarkup = fields.map((prompt, index) =>
      `<label class="answer-field"><span>${escape(prompt)}</span><textarea rows="3" autocomplete="off" placeholder="${escape(examples[index])}"></textarea></label>`
    ).join('\n');
    const saveControls = fields.length ? `
      <button type="button" class="save-exercise-answers" disabled hidden>A mentéshez válaszolj minden kérdésre</button>
      <p class="exercise-saved" role="status" hidden>A válaszokat megtalálod a <a href="#my-answers">Válaszaim</a> menüben.</p>
      <div class="exercise-clear-row">
        <button class="reflection-clear exercise-clear" type="button" hidden>Válaszok törlése ezen a kártyán</button>
      </div>
      <p class="copy-status" role="status"></p>` : '';
    const content = body.replace('<!-- fields -->', () => fieldMarkup);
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
          <span class="exercise-title-row">
            <span class="exercise-title">${escape(title)}</span>
            <span class="card-icon exercise-completion" role="img" aria-label="Nincs befejezve"></span>
          </span>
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
    <p id="exercise-count" role="status"></p>
  </div>
  <div class="exercise-list">${cards.join('\n')}</div>`;
}

export function renderQuestions(groups) {
  const cards = groups.map(({ id, title, questions, examples }, position) =>
    `<details class="reflection-card" data-card-type="reflection" id="${escape(id)}" style="--reflection-position: ${position + 1}">
      <summary>${cardIcon}<span class="reflection-label">Önismereti kérdések</span><strong>${escape(title)}</strong></summary>
      <div class="reflection-body">
        <p class="reflection-status" role="status"></p>
        ${questions.map((question, index) => `<label class="answer-field"><span>${escape(question)}</span><textarea rows="3" data-reflection-answer="${index + 1}" autocomplete="off" placeholder="${escape(examples[index])}"></textarea></label>`).join('\n')}
        <div class="reflection-actions">
          <button class="reflection-clear" type="button" hidden>Válaszok törlése ezen a kártyán</button>
        </div>
      </div>
    </details>`
  );
  const columns = [0, 1].map((column) =>
    `<div class="reflection-column">${cards.filter((_, position) => position % 2 === column).join('\n')}</div>`);
  return `<div class="reflection-grid">${columns.join('\n')}</div>`;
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
