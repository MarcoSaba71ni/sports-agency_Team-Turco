const images = [
  "../images/Trainers-TeamTurco/Diogo-img1.jpeg",
  "../images/Trainers-TeamTurco/Diogo-img6-Copy.jpeg"
];

const heroImg = document.getElementById("hero-img");
let currentIndex = 0;

setInterval(() => {
  // fade out
  heroImg.classList.remove("opacity-100");
  heroImg.classList.add("opacity-0");

  setTimeout(() => {
    currentIndex = (currentIndex + 1) % images.length;
    heroImg.src = images[currentIndex];

    // Apply positioning adjustment for second image on small screens
    if (currentIndex === 1) {
      heroImg.classList.remove("object-[center_65%]");
      heroImg.classList.add("object-left-[40%]", "sm:object-[center_65%]");
    } else {
      heroImg.classList.remove("object-left-[40%]", "sm:object-[center_65%]");
      heroImg.classList.add("object-[center_65%]");
    }

    // fade in
    heroImg.classList.remove("opacity-0");
    heroImg.classList.add("opacity-100");
  }, 300);
}, 4000);