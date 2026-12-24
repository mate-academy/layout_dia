'use strict';

const page = document.querySelector('.page');
const menu = document.querySelector('.menu');
const burger = document.querySelector('.burger');
const menuClose = document.querySelector('.menu__close');
const desktop = window.matchMedia('(min-width: 1024px)');

function toggleMenu(isOpen) {
  menu.classList.toggle('menu--open', isOpen);
  page.classList.toggle('page--locked', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
}

function closeMenu() {
  toggleMenu(false);
}

burger.addEventListener('click', () => {
  toggleMenu(true);
  menuClose.focus();
});

menuClose.addEventListener('click', () => {
  closeMenu();
  burger.focus();
});

menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    closeMenu();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('menu--open')) {
    closeMenu();
    burger.focus();
  }
});

desktop.addEventListener('change', closeMenu);

const slides = document.querySelector('.slider__list');
const slidesCount = slides.children.length;
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slidesCount) % slidesCount;
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
}

document
  .querySelector('.slider__button--prev')
  .addEventListener('click', () => showSlide(currentSlide - 1));

document
  .querySelector('.slider__button--next')
  .addEventListener('click', () => showSlide(currentSlide + 1));

const form = document.querySelector('.form');
const fields = form.querySelectorAll('.form__field');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  fields.forEach((field) => {
    field.value = field.value.trim();
  });

  if (!form.reportValidity()) {
    return;
  }

  form.reset();
  document.activeElement.blur();
  window.scrollTo(0, 0);
});
