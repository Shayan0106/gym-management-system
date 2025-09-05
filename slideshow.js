const animatedBackground = document.getElementById('animated-background');
const images = [
  'https://images.pexels.com/photos/949126/pexels-photo-949126.jpeg',
  'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg',
  'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg',
  'https://images.pexels.com/photos/3253501/pexels-photo-3253501.jpeg'
];

let currentImage = 0;

function changeBackground() {
  animatedBackground.style.backgroundImage = `url('${images[currentImage]}')`;

  currentImage = (currentImage + 1) % images.length;
}

changeBackground();
setInterval(changeBackground, 6000);