// Portfolio - JavaScript touches
// 1. Dark / light theme toggle, saved in localStorage
// 2. Mobile menu toggle
// 3. Reveal sections on scroll (IntersectionObserver)

// ----- 1. Theme toggle -----
// The chosen theme is saved so the page remembers it on the next visit.
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');

root.dataset.theme = localStorage.getItem('theme') || 'dark';

themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// ----- 2. Mobile menu -----
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', false);
  });
});

// ----- 3. Reveal on scroll -----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
