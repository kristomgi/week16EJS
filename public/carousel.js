// Carousel functionality
const images = ['cv_portree.jpg', 'pilt2.png', 'pilt3.jpg', 'pilt4.jpg'];
const carouselImage = document.getElementById('carousel-image');
let currentIndex = 0;

if (carouselImage) {
  const transitionImage = (src) => {
    carouselImage.style.opacity = '0';
    setTimeout(() => {
      carouselImage.src = `/images/${src}`;
      carouselImage.style.opacity = '1';
    }, 200);
  };

  const changeImage = (direction) => {
    currentIndex = (currentIndex + direction + images.length) % images.length;
    transitionImage(images[currentIndex]);
  };

  const nextBtn = document.getElementById('next-btn');
  const prevBtn = document.getElementById('prev-btn');

  if (nextBtn) nextBtn.addEventListener('click', () => changeImage(1));
  if (prevBtn) prevBtn.addEventListener('click', () => changeImage(-1));
}
