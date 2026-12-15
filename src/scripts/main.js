import '../styles/main.scss';
import photoImage from '../images/Photo.svg';

const form = document.querySelector('.footer__form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    form.reset();

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}

const slider = document.querySelector('.photo-slider');

if (slider) {
  const arrows = slider.querySelectorAll('.photo-slider__arrow');
  const photo = document.querySelector('.hero__photo-image');

  const slides = [
    {
      image: photoImage,
      alt: 'Person wearing a smartwatch',
    },
  ];

  let currentSlide = 0;

  function showSlide(index) {
    const slide = slides[index];

    photo.src = slide.image;
    photo.alt = slide.alt;

    arrows.forEach((arrow) => {
      arrow.disabled = slides.length <= 1;
    });
  }

  arrows[0].addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });

  arrows[1].addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });

  showSlide(currentSlide);
}
