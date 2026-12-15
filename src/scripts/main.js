
import '../styles/main.scss';

const slider = document.querySelector('.photo-slider');

if (slider) {
  const arrows = slider.querySelectorAll('.photo-slider__arrow');
  const photo = document.querySelector('.hero__photo-image');

  const slides = [
    {
      image: './src/images/Photo.svg',
      alt: 'Person wearing a smartwatch',
    },
  ];

  let currentSlide = 0;

  function showSlide(index) {
    const slide = slides[index];

    photo.src = slide.image;
    photo.alt = slide.alt;

    arrows[0].disabled = slides.length <= 1;
    arrows[1].disabled = slides.length <= 1;
  }

  arrows[0].addEventListener('click', () => {
    currentSlide =
      (currentSlide - 1 + slides.length) % slides.length;

    showSlide(currentSlide);
  });

  arrows[1].addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;

    showSlide(currentSlide);
  });

  showSlide(currentSlide);
}
