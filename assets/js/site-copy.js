export const copy = JSON.parse(document.querySelector('#site-copy').textContent);

export function message(template, values) {
  return template.replace(/\{(\w+)\}/g, (token, name) =>
    Object.hasOwn(values, name) ? values[name] : token);
}
