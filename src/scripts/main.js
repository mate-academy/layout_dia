'use strict';

const slides = [
  {
    src: 'src/images/slider/slide-img-1.jpg',
    label: 'Intro',
    caption: 'By the same illusion which lifts the horizon.',
  },
  {
    src: 'src/images/slider/slide-img-2.png',
    label: 'Strategy',
    caption: 'Bold ideas that solve real business challenges.',
  },
  {
    src: 'src/images/slider/slide-img-3.png',
    label: 'Design',
    caption: 'Clean, human-centered digital experiences.',
  },
];

const image = document.querySelector('.slider__image');
const label = document.querySelector('.slider__label');
const caption = document.querySelector('.slider__caption');
const prevBtn = document.querySelector('.slider__arrow--prev');
const nextBtn = document.querySelector('.slider__arrow--next');

let currentIndex = 0;

function updateSlide() {
  const slide = slides[currentIndex];

  image.src = slide.src;
  label.textContent = slide.label;
  caption.textContent = slide.caption;
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlide();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide();
});
