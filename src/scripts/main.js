'use strict';

const slides = document.querySelectorAll('.slider__image');
const burger = document.querySelector('.hero__burger');
const nav = document.querySelector('.nav');
let current = 0;

function showSlide(step) {
  slides[current].classList.remove('slider__image--active');
  current = (current + step + slides.length) % slides.length;
  slides[current].classList.add('slider__image--active');
}

function toggleMenu(isOpen) {
  nav.classList.toggle('nav--open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
}

document
  .querySelector('.slider__button--prev')
  .addEventListener('click', () => showSlide(-1));

document
  .querySelector('.slider__button--next')
  .addEventListener('click', () => showSlide(1));

burger.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('nav--open'));
});

nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    toggleMenu(false);
  }
});

document.querySelector('.form').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
