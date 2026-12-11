import { copy } from './site-copy.js';
const mobileMenu = document.querySelector('.mobile-nav');
mobileMenu.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  mobileMenu.open = false;
  if (link.getAttribute('href').startsWith('#')) {
    requestAnimationFrame(() => document.querySelector('#main').focus({ preventScroll: true }));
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

const quickSupport = document.querySelector('details#quick-support');
if (quickSupport) {
  function openQuickSupportLink() {
    if (location.hash === '#quick-support') quickSupport.open = true;
  }
  openQuickSupportLink();
  window.addEventListener('hashchange', openQuickSupportLink);
}

for (const container of document.querySelectorAll('[data-warning-dismiss]')) {
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.textContent = copy.acknowledge;
  dismiss.addEventListener('click', () => {
    container.closest('.warning-card').hidden = true;
    document.querySelector('#main').focus({ preventScroll: true });
  });
  container.append(dismiss);
}
