// Paste your full Instagram profile URL between the quotes to enable it on every page.
const instagramUrl = "";

// Choose a reading theme before the browser paints the page.
const root = document.documentElement;
const preference = window.matchMedia('(prefers-color-scheme: dark)');
let choice;
try { choice = localStorage.getItem('akm-reading-theme'); } catch {}
root.dataset.theme = choice || (preference.matches ? 'dark' : 'light');

document.addEventListener('DOMContentLoaded', () => {
  const instagram = document.querySelector('footer .instagram');
  if (instagram && instagramUrl.trim()) instagram.href = instagramUrl.trim();

  const button = document.querySelector('#theme');

  function nextTheme() {
    return root.dataset.theme === 'light' ? 'dark' : 'light';
  }

  function labelButton() {
    const next = nextTheme();
    button.textContent = next === 'dark' ? 'Dark mode' : 'Light mode';
    button.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  }

  labelButton();
  button.hidden = false;
  button.addEventListener('click', () => {
    choice = nextTheme();
    root.dataset.theme = choice;
    try { localStorage.setItem('akm-reading-theme', choice); } catch {}
    labelButton();
  });
  preference.addEventListener('change', () => {
    if (!choice) {
      root.dataset.theme = preference.matches ? 'dark' : 'light';
      labelButton();
    }
  });
});

// The menu in index.html is the master copy. Embedded links still work offline.
async function syncMenu() {
  const nav = document.querySelector('nav[aria-label="Main"]');
  const current = nav.querySelector('[aria-current]');
  if (!current || location.protocol === 'file:') return;

  const response = await fetch('index.html');
  if (!response.ok) return;
  const home = new DOMParser().parseFromString(await response.text(), 'text/html');
  const links = [...home.querySelectorAll('nav[aria-label="Main"] a[href]')];
  if (!links.length) return;
  const existing = [...nav.querySelectorAll('a')];
  const updated = links.map(link => {
    const href = link.getAttribute('href');
    const match = existing.find(a => a.getAttribute('href') === href);
    if (match && match.textContent === link.textContent) return match;
    const a = document.createElement('a');
    a.setAttribute('href', href);
    a.textContent = link.textContent;
    if (a.href === current.href) a.setAttribute('aria-current', current.getAttribute('aria-current'));
    return a;
  });
  if (existing.length !== updated.length || updated.some((a, i) => a !== existing[i])) {
    nav.replaceChildren(...updated);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  syncMenu().catch(() => { /* Keep the local navigation. */ });
});
