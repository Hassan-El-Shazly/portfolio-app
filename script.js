// Portfolio - the only three things JavaScript does here.
// 1. Light / dark theme button (the saved theme is applied early, in the <head> script in index.html)
// 2. Mobile menu open and close
// 3. Sections fade in when they scroll into view

// ----- 1. Theme -----
// The chosen theme is saved, so the page remembers it on the next visit.
const html = document.documentElement;
const themeButton = document.getElementById('theme-toggle');

// The button label says where a click takes you, so screen reader users hear the same thing as sighted users.
function setThemeLabel() {
  const nextTheme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  themeButton.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
}

setThemeLabel();

themeButton.addEventListener('click', () => {
  const nextTheme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  html.dataset.theme = nextTheme;
  setThemeLabel();
  // Saving can fail in private mode; the theme still changes for this visit.
  try { localStorage.setItem('theme', nextTheme); } catch (e) {}
});

// ----- 2. Mobile menu -----
const menuButton = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// One place that opens or closes the menu, used by the button and by the links.
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

// Tapping a link closes the menu, then the browser jumps to the section.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// The Escape key closes the open menu.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// ----- 3. Fade in on scroll -----
// Every .reveal element gets .visible the first time it enters the screen,
// then we stop watching it.
const revealWatcher = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      revealWatcher.unobserve(entry.target);
    }
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealWatcher.observe(el));
