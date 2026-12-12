const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = (text) => text.replace(/[&<>"']/g, (character) => entities[character]);
const characters = Object.fromEntries(Object.entries(entities).map(([character, entity]) => [entity, character]));
export const unescape = (text) => text.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => characters[entity]);

export function renderInlineMarkdown(text) {
  return escape(text)
    .replace(/(?<!\*)(\*{1,2})(?![\s*])([^*\r\n]*?[^\s*])\1(?!\*)/g, (_, marker, content) => {
      const tag = marker === '**' ? 'strong' : 'em';
      return `<${tag}>${content}</${tag}>`;
    })
    .replace(/\r\n?|\n/g, '<br>');
}

const cardIcon = '<span class="card-icon" aria-hidden="true"></span>';

export function renderExercises(exercises, sources, resources, copy) {
  const resourceUrls = new Map(resources.map(({ id, url }) => [id, url]));
  const cards = exercises.map(({ id, title, metadata, preview, body, fields, examples = [], related = [], topics = [] }) => {
    const fieldMarkup = fields.map((prompt, index) =>
      `<label class="answer-field"><span>${escape(prompt)}</span><textarea rows="3" autocomplete="off" placeholder="${escape(examples[index])}"></textarea></label>`
    ).join('\n');
    const saveControls = fields.length ? `
      <button type="button" class="save-exercise-answers" disabled hidden>${escape(copy.saveBlocked)}</button>
      <p class="exercise-saved" role="status" hidden>${escape(copy.savedBeforeLink)} <a href="#my-answers">${escape(copy.myAnswers)}</a> ${escape(copy.savedAfterLink)}</p>
      <div class="exercise-clear-row">
        <button class="reflection-clear exercise-clear" type="button" hidden>${escape(copy.clearCard)}</button>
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
        ${relatedBlock('information', escape(copy.relatedTopics), topicLinks.map((link) => linkMarkup(link)))}
        ${relatedBlock('resource', escape(copy.relatedTheory), theoryLinks.map((link) => linkMarkup(link, resourceUrls.get(link.id))))}
      </div>`;
    const relatedLinks = otherLinks.length ? `<ul class="related-links">${otherLinks.map((link) =>
      `<li>${linkMarkup(link)}</li>`).join('')}</ul>` : '';
    const caption = [metadata.duration, metadata.format].map(escape).join(' · ');
    return `<details class="exercise" data-card-type="exercise" id="${escape(id)}">
      <summary>
        <h2>
          <span class="reflection-label">${escape(copy.exerciseLabel)}</span>
          <span class="exercise-title-row">
            <span class="exercise-title">${escape(title)}</span>
            <span class="card-icon exercise-completion" role="img" aria-label="${escape(copy.incomplete)}"></span>
          </span>
          <span class="exercise-meta">${caption}</span>
          <span class="exercise-purpose">${renderInlineMarkdown(preview)}</span>
        </h2>
      </summary>
      <div class="exercise-body">${content}${saveControls}${references}${relatedLinks}</div>
    </details>`;
  });

  return `<div class="exercise-list">${cards.join('\n')}</div>`;
}

export function renderQuestions(groups, copy) {
  const cards = groups.map(({ id, title, questions, examples }, position) =>
    `<details class="reflection-card" data-card-type="reflection" id="${escape(id)}" style="--reflection-position: ${position + 1}">
      <summary>${cardIcon}<span class="reflection-label">${escape(copy.reflectionLabel)}</span><strong>${escape(title)}</strong></summary>
      <div class="reflection-body">
        <p class="reflection-status" role="status"></p>
        ${questions.map((question, index) => `<label class="answer-field"><span>${escape(question)}</span><textarea rows="3" data-reflection-answer="${index + 1}" autocomplete="off" placeholder="${escape(examples[index])}"></textarea></label>`).join('\n')}
        <div class="reflection-actions">
          <button class="reflection-clear" type="button" hidden>${escape(copy.clearCard)}</button>
        </div>
      </div>
    </details>`
  );
  const columns = [0, 1].map((column) =>
    `<div class="reflection-column">${cards.filter((_, position) => position % 2 === column).join('\n')}</div>`);
  return `<div class="reflection-grid">${columns.join('\n')}</div>`;
}

export function renderResources(resources, copy) {
  const categories = [...new Set(resources.map(({ classification }) => classification))];
  const filters = `<div class="filter-buttons" id="resource-filters" role="group" aria-label="${escape(copy.resourceFilters)}" hidden>
    <button type="button" data-resource-filter="" aria-pressed="true">${escape(copy.allResources)}</button>
    ${categories.map((category) =>
    `<button type="button" data-resource-filter="${escape(category)}" aria-pressed="false">${escape(category)}</button>`).join('\n    ')}
  </div>`;
  return `${filters}
  <div class="resource-list">${resources.map((resource) => {
    const [author, ...titleParts] = resource.title.split(' – ');
    const title = titleParts.join(' – ');
    const url = escape(resource.url);
    return `<article id="${escape(resource.id)}" data-card-type="resource">
      <button class="resource-kind" type="button" data-kind="${escape(resource.classification)}" disabled>${escape(resource.classification)}</button>
      <h2>${cardIcon}<a href="${url}">${escape(title || author)}</a></h2>
      <p class="resource-type">${title ? escape(author) + ' · ' : ''}${renderInlineMarkdown(resource.type)}</p>
      <p>${renderInlineMarkdown(resource.summary)}</p>
      <p class="tag">${escape(resource.topics)}</p>
      <div class="resource-action"><a class="resource-link" href="${url}" aria-label="${escape(copy.openResource)}: ${escape(resource.title)}">${escape(copy.openResource)} <span aria-hidden="true">↗</span></a></div>
    </article>`;
  }).join('\n')}</div>`;
}
