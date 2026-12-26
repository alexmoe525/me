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

  function labelButton() {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    button.title = 'Switch to ' + next + ' mode';
    button.setAttribute('aria-label', button.title);
  }

  labelButton();
  button.hidden = false;
  button.addEventListener('click', () => {
    choice = root.dataset.theme === 'light' ? 'dark' : 'light';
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
