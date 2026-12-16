const navButton = document.querySelector('.menu');
const nav = document.querySelector('#navlinks');
const header = document.querySelector('.site-head');
navButton.addEventListener('click', () => {
  const open = navButton.getAttribute('aria-expanded') !== 'true';
  navButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    nav.classList.remove('open');
    navButton.setAttribute('aria-expanded', 'false');
  }
});
const syncHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
const photo = document.querySelector('#mainphoto');
const source = document.querySelector('#product-avif');
function applyProduct(index) {
  document.documentElement.style.setProperty('--accent', index ? 'var(--sabr-lavender)' : 'var(--sabr-harmony)');
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  panels.forEach((panel, i) => { panel.hidden = i !== index; });
  const name = index ? 'Lavender' : 'Harmony';
  photo.src = `assets/img/${name.toLowerCase()}-bar-1200.webp`;
  photo.alt = `${name} exfoliating soap bar`;
  source.srcset = `assets/img/${name.toLowerCase()}-bar-1200.avif`;
}
function chooseProduct(index) {
  if (index < 0 || index >= tabs.length) return;
  if (document.startViewTransition) document.startViewTransition(() => applyProduct(index));
  else applyProduct(index);
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => chooseProduct(index));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      chooseProduct(next);
      tabs[next].focus();
    }
  });
});
document.querySelectorAll('[data-select]').forEach(link => link.addEventListener('click', () => chooseProduct(Number(link.dataset.select))));
document.querySelectorAll('[data-product]').forEach(button => button.addEventListener('click', () => chooseProduct(Number(button.dataset.product))));
