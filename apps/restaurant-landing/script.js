// Tasty Bites - the small JavaScript parts.
// 1. The navbar gets a solid background once you scroll
// 2. Mobile menu open and close
// 3. Booking form check (nothing is sent anywhere)
// 4. "Today" opening hours, worked out from the real date
// 5. Sections fade in when they scroll into view

// ----- 1. Navbar on scroll -----
const navbar = document.getElementById('navbar');
const menuButton = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

function updateNavbar() {
  // keep the bar solid while the mobile menu is open, even at the top of the page
  navbar.classList.toggle('scrolled', navLinks.classList.contains('open') || window.scrollY > 60);
}

window.addEventListener('scroll', updateNavbar);
updateNavbar();

// ----- 2. Mobile menu -----
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  updateNavbar();
}

menuButton.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Escape closes the menu and puts the focus back on the button
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// ----- 3. Booking form check -----
const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const guestsInput = document.getElementById('guests');
const allFields = [nameInput, phoneInput, guestsInput];

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const guests = Number(guestsInput.value);

  // Start clean: no old message, no field marked invalid.
  message.className = 'form-message';
  allFields.forEach((field) => field.removeAttribute('aria-invalid'));

  if (name.length < 2) return showError('Please enter your name.', nameInput);
  // Egyptian mobile numbers: 11 digits, starting with 01
  if (!/^01[0-9]{9}$/.test(phone)) return showError('Phone should be 11 digits and start with 01.', phoneInput);
  if (!Number.isInteger(guests) || guests < 1 || guests > 20) return showError('Guests must be between 1 and 20.', guestsInput);

  message.textContent = `Thanks ${name}. We would call ${phone} to confirm a table for ${guests}.`;
  message.classList.add('ok');
  form.reset();
  guestsInput.value = 2;
});

// Show the message, mark the field, and put the cursor back in it.
function showError(text, field) {
  message.textContent = text;
  message.classList.add('err');
  field.setAttribute('aria-invalid', 'true');
  field.focus();
}

// ----- 4. Today's opening hours -----
// getDay(): 0 = Sunday ... 6 = Saturday. Thursday to Saturday we close at 1 am.
const weekday = new Date().getDay();
const openLate = weekday >= 4 && weekday <= 6;
document.getElementById('today-status').textContent = openLate ? '1 pm \u2013 1 am' : '1 pm \u2013 11 pm';

// ----- 5. Fade in on scroll -----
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
