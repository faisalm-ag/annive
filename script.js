let current = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    dots[i].classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
      dots[i].classList.add("active");
    }
  });
  current = index;
}

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

function currentSlide(index) {
  showSlide(index);
}

// Auto slide every 6s
setInterval(nextSlide, 6000);

// Musik control
const music = document.getElementById("bg-music");
function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}
