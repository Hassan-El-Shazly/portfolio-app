// FizzUp - the small JavaScript parts.
// 1. Flavor picker: one attribute on <html> (data-flavor) changes the colors of
//    the whole page, because the CSS colors are variables that read that attribute.
// 2. Mobile menu open and close
// 3. Sections fade in when they scroll into view

// ----- 1. Flavor picker -----
const flavorButtons = document.querySelectorAll('.flavor-btn');
const heroWord = document.getElementById('flavor-word');
const canFlavor = document.getElementById('can-flavor');
const flavorDescription = document.getElementById('flavor-desc');

// Everything one flavor needs (color name, big word, can label, description)
// lives on its own button in data-* attributes, so the HTML is the only list.
flavorButtons.forEach((button) => {
  button.addEventListener('click', () => {
    // Mark the clicked flavor as the chosen one: for the styling and for screen readers.
    flavorButtons.forEach((other) => {
      const chosen = other === button;
      other.classList.toggle('active', chosen);
      other.setAttribute('aria-pressed', chosen);
    });

    document.documentElement.dataset.flavor = button.dataset.flavor;
    heroWord.textContent = button.dataset.word;
    canFlavor.textContent = button.dataset.name;
    flavorDescription.textContent = button.dataset.desc;
  });
});

// ----- 2. Mobile menu -----
const menuButton = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// One place that opens or closes the menu, used by the button and by the links.
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); // the button names what it will do
}

// Escape closes the menu and puts focus back on the button that opened it.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

menuButton.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// ----- 3. Fade in on scroll -----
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
