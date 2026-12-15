const menu = document.querySelector('.menu');
const links = document.querySelector('.links');
const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
const gallery = document.querySelector('.detailgrid');
const photo = document.querySelector('#mainphoto');
let fadeTimer;

function setPhoto(src, alt) {
  const file = src.split("/").pop();
  const stem = file.replace(/-(?:800|1200)\.(?:png|jpg|webp|avif)$/, "");
  photo.src = `assets/img/${stem}-1200.png`;
  photo.alt = alt;
  photo.srcset = `assets/img/${stem}-800.png 800w, assets/img/${stem}-1200.png 1200w`;
  photo.sizes = "(max-width: 700px) 90vw, 58vw";
}

function selectProduct(index) {
  gallery.classList.add('changing');
  window.clearTimeout(fadeTimer);
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  panels.forEach((panel, i) => { panel.hidden = i !== index; });
  document.documentElement.style.setProperty('--accent', index ? 'var(--sabr-lavender)' : 'var(--sabr-harmony)');
  const name = index ? 'Lavender' : 'Harmony';
  const stem = index ? 'lavender-bar' : 'harmony-bar';
  photo.classList.toggle('harmony-cutout', index === 0);
  setPhoto(`assets/img/${stem}-1200.png`, `${name} soap bar`);
  fadeTimer = window.setTimeout(() => gallery.classList.remove('changing'), 200);
}

menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
});
links.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
    links.classList.remove('open');
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    menu.setAttribute('aria-expanded', 'false');
    links.classList.remove('open');
  }
});
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectProduct(index));
  tab.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next = (index + 1) % tabs.length;
      selectProduct(next);
      tabs[next].focus();
    }
  });
});
document.querySelectorAll('[data-select]').forEach(link => {
  link.addEventListener('click', () => selectProduct(link.dataset.select === 'lavender' ? 1 : 0));
});
const header = document.querySelector('.head');
const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(section => observer.observe(section));
selectProduct(0);

const themeButton = document.querySelector('.theme-toggle');
const themeModes = ['system', 'light', 'dark'];
function applyTheme(mode) {
  document.documentElement.dataset.theme = mode;
  try { localStorage.setItem('sabr-theme', mode); } catch {}
  const label = `Theme: ${mode[0].toUpperCase()}${mode.slice(1)}`;
  themeButton.textContent = label;
  themeButton.setAttribute('aria-label', `Color theme: ${mode}. Activate to change theme.`);
}
themeButton.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme || 'system';
  applyTheme(themeModes[(themeModes.indexOf(current) + 1) % themeModes.length]);
});
applyTheme(document.documentElement.dataset.theme || 'system');

