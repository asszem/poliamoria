const mobileMenu = document.querySelector('.mobile-nav');
const sectionIndex = document.querySelector('.section-index');
const mobileLayout = matchMedia('(max-width: 63.999rem)');
const navigationLinks = document.querySelectorAll('.site-header a[href^="#"], .section-index a');
const sections = Array.from(document.querySelectorAll('main > section[id]'));

sectionIndex.open = !mobileLayout.matches;
mobileLayout.addEventListener('change', ({ matches }) => {
  sectionIndex.open = !matches;
  mobileMenu.open = false;
});

mobileMenu.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  mobileMenu.open = false;
  const heading = target.querySelector('h2, h1');
  heading.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => heading.focus({ preventScroll: true }));
});

mobileMenu.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileMenu.open) return;
  mobileMenu.open = false;
  mobileMenu.querySelector('summary').focus();
});

let scheduled = false;
let current;

function updateCurrentSection() {
  scheduled = false;
  const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginBlockStart) + 2;
  let section = sections[0];
  for (const candidate of sections) {
    if (candidate.getBoundingClientRect().top > offset) break;
    section = candidate;
  }
  if (section.id === current) return;
  current = section.id;
  for (const link of navigationLinks) {
    if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function scheduleUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
updateCurrentSection();
