const menuToggle = document.querySelector('.header__menu');
const navigation = document.querySelector('.header__nav');
const desktop = window.matchMedia('(min-width: 1024px)');

function setMenuOpen(isOpen) {
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  navigation.classList.toggle('header__nav--open', isOpen);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenuOpen(false);
  }
});

document.addEventListener('click', (event) => {
  if (
    !menuToggle.contains(event.target) &&
    !navigation.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (
    event.key === 'Escape' &&
    menuToggle.getAttribute('aria-expanded') === 'true'
  ) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

desktop.addEventListener('change', () => setMenuOpen(false));

const slider = document.querySelector('.slider');
const slides = Array.from(slider.querySelectorAll('.slider__image'));
const slideStatus = slider.querySelector('.slider__status');
let currentSlide = 0;

function moveSlider(step) {
  const previousSlide = slides[currentSlide];

  previousSlide.classList.remove('slider__image--active');
  previousSlide.setAttribute('aria-hidden', 'true');

  currentSlide = (currentSlide + step + slides.length) % slides.length;

  const activeSlide = slides[currentSlide];

  activeSlide.classList.add('slider__image--active');
  activeSlide.removeAttribute('aria-hidden');
  slideStatus.textContent = `Slide ${currentSlide + 1} of ${slides.length}. ${activeSlide.alt}.`;
}

slider
  .querySelector('.slider__arrow--previous')
  .addEventListener('click', () => {
    moveSlider(-1);
  });

slider.querySelector('.slider__arrow--next').addEventListener('click', () => {
  moveSlider(1);
});

const contactForm = document.querySelector('.contact-form');
const nameField = contactForm.elements.namedItem('name');
const messageField = contactForm.elements.namedItem('message');

for (const field of [nameField, messageField]) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!nameField.value.trim()) {
    nameField.setCustomValidity('Enter your name.');
  }

  if (!messageField.value.trim()) {
    messageField.setCustomValidity('Enter a message.');
  }

  if (!contactForm.reportValidity()) {
    return;
  }

  contactForm.reset();
  history.replaceState(history.state, '', location.pathname + location.search);
  document.querySelector('.header .logo').focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
