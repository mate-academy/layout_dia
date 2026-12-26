'use strict';

const page = document.querySelector('.page');
const switcher = page.querySelector('.theme-switcher');

/* Theme switcher */
switcher.addEventListener('click', () => {
  page.classList.toggle('page--theme-2');
  switcher.classList.toggle('theme-switcher--theme-2');
});

/* Hero slider */
const slides = [
  {
    title: 'INTRO',
    text: 'By the same illusion which lifts the horizon.',
  },
  {
    title: 'SECOND',
    text: 'By the same illusion which lifts the horizon.',
  },
  {
    title: 'THIRD',
    text: 'By the same illusion which lifts the horizon.',
  },
];

let currentIndex = 0;

const slider = page.querySelector('.slider');
const image = slider.querySelector('.slider__bg-img');
const title = slider.querySelector('.slider__title');
const description = slider.querySelector('.slider__description');
const prevButton = slider.querySelector('.slider__button--prev');
const nextButton = slider.querySelector('.slider__button--next');

function showSlide() {
  const slide = slides[currentIndex];

  image.className = `slider__bg-img slider__bg-img--${currentIndex + 1}`;
  title.textContent = slide.title;
  description.textContent = slide.text;
}

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide();
});

prevButton.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide();
});

/* Contact form */
const form = page.querySelector('.contact__form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.reset();
  window.scrollTo(0, 0);
});
