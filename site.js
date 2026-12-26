// Choose a reading theme before the browser paints the page.
const root = document.documentElement;
const preference = window.matchMedia('(prefers-color-scheme: dark)');
let choice;
try { choice = localStorage.getItem('akm-reading-theme'); } catch {}
root.dataset.theme = choice || (preference.matches ? 'dark' : 'light');

document.addEventListener('DOMContentLoaded', () => {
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

  // Only the ten-minute story has a reading progress line.
  const bar = document.querySelector('#progress');
  if (bar) {
    const track = () => {
      const range = root.scrollHeight - innerHeight;
      const fraction = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      bar.style.transform = 'scaleX(' + fraction + ')';
    };
    track();
    addEventListener('scroll', track, { passive: true });
    addEventListener('resize', track);
    document.querySelector('details').addEventListener('toggle', track);
    addEventListener('pageshow', track);
  }
});
