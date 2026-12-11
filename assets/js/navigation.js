const mobileMenu = document.querySelector('.mobile-nav');
const sectionIndex = document.querySelector('.section-index');

if (sectionIndex) {
  const mobileLayout = matchMedia('(max-width: 63.999rem)');
  sectionIndex.open = !mobileLayout.matches;
  mobileLayout.addEventListener('change', ({ matches }) => {
    sectionIndex.open = !matches;
    mobileMenu.open = false;
  });
}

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
