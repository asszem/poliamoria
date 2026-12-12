import { escape, unescape } from './render-content.mjs';

function detailTitles(section, titleFromSummary) {
  return new Map(
    [...section.matchAll(/<details\b[^>]*\sid="([a-z0-9-]+)"[^>]*>\s*<summary>([\s\S]*?)<\/summary>/g)]
      .map(([, id, summary]) => [id, unescape(titleFromSummary(summary).trim())]),
  );
}

export function renderUnderstandingRecommendations(section, recommendations, { exercises, resources, support, together, copy }) {
  const supportPanels = [...support.matchAll(/<section id="(?:scenario-support|polyamory-support)">([\s\S]*?)<\/section>/g)];
  const supportTitles = new Map(supportPanels.flatMap(([, panel]) => [...detailTitles(panel, (summary) => summary)]));
  const techniqueTitles = detailTitles(together, (summary) => summary.match(/<strong>([^<]+)<\/strong>/)[1]);
  const groups = [
    { key: 'resources', type: 'resource', label: copy.relatedResource, titles: new Map(resources.map(({ id, title }) => [id, title])) },
    { key: 'support', type: 'reflection', label: copy.relatedSupport, titles: supportTitles, className: 'scenario-support-link' },
    { key: 'exercises', type: 'exercise', label: copy.relatedExercise, titles: new Map(exercises.map(({ id, title }) => [id, title])) },
    { key: 'techniques', type: 'information', label: copy.relatedTechnique, titles: techniqueTitles, className: 'relationship-technique-link' },
  ];
  const seen = new Set();
  const markup = section.replace(/<article id="([^"]+)"[^>]*data-card-type="information"[^>]*>[\s\S]*?<\/article>/g, (article, id) => {
    const marker = '<!-- related-recommendations -->';
    if (!article.includes(marker)) throw new Error(`Missing recommendation marker for ${id}.`);
    seen.add(id);
    const blocks = groups.map(({ key, type, label, titles, className }) => {
      const target = recommendations[id]?.[key];
      if (!titles.has(target)) throw new Error(`Expected one valid ${key} recommendation for ${id}: ${target}`);
      const classes = className ? ` class="${className}"` : '';
      return `<a${classes} data-card-type="${type}" href="#${escape(target)}">
  <span class="card-icon" aria-hidden="true"></span>
  <span>
    <span class="related-card-label">${escape(label)}</span>
    <span class="related-card-title">${escape(titles.get(target))}</span>
  </span>
</a>`;
    });
    return article.replace(marker, () => `<div class="related-card-links">\n${blocks.join('\n')}\n</div>`);
  });
  for (const id of Object.keys(recommendations)) {
    if (!seen.has(id)) throw new Error(`Unknown understanding topic: ${id}`);
  }
  return markup;
}
