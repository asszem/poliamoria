import { copy } from './site-copy.js';
const mobileMenu = document.querySelector('.mobile-nav');
document.querySelector('.site-header').addEventListener('click', (event) => {
  const link = event.target.closest('nav a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.getAttribute('aria-current') !== 'page' || !link.hash) return;

  event.preventDefault();
  if (mobileMenu.contains(link)) mobileMenu.open = false;
  const destination = document.getElementById(link.hash.slice(1));
  document.querySelector('#main').focus({ preventScroll: true });
  destination?.scrollIntoView();
});

window.addEventListener('pageshow', (event) => {
  if (!event.persisted || !mobileMenu.open) return;
  mobileMenu.open = false;
  if (mobileMenu.contains(document.activeElement)) {
    mobileMenu.querySelector('summary').focus({ preventScroll: true });
  }
});

mobileMenu.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileMenu.open) return;
  mobileMenu.open = false;
  mobileMenu.querySelector('summary').focus();
});

const legacyLinks = document.querySelector('#legacy-links');
if (legacyLinks) {
  const destinations = JSON.parse(legacyLinks.textContent);
  const redirect = () => {
    const anchor = location.hash.slice(1);
    if (!Object.hasOwn(destinations, anchor)) return;
    const destination = new URL(destinations[anchor], location.href);
    destination.search = location.search;
    location.replace(destination);
  };
  redirect();
  window.addEventListener('hashchange', redirect);
}

for (const container of document.querySelectorAll('[data-warning-dismiss]')) {
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'warning-card-dismiss';
  dismiss.textContent = copy.acknowledge;
  dismiss.addEventListener('click', () => {
    container.closest('.warning-card').hidden = true;
    document.querySelector('#main').focus({ preventScroll: true });
  });
  container.append(dismiss);
}
