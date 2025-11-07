let slideIndex = 0;
let interval = setInterval(() => changeSlide(1), 3000); // Auto switch every 4 seconds

// Function to show slides
function showSlides() {
  const slides = document.querySelector(".slides");
  const dots = document.querySelectorAll(".dot");
  const totalSlides = document.querySelectorAll(".slides img").length;

  slideIndex = slideIndex % totalSlides;
  slides.style.transform =
    "translateX(" + (-slideIndex * 100) / totalSlides + "%)";

  // Remove active class from all dots
  dots.forEach((dot) => dot.classList.remove("active-dot"));
  // Add active class to the current dot
  dots[slideIndex].classList.add("active-dot");
}

// Function to change slide when arrows are clicked
function changeSlide(n) {
  const totalSlides = document.querySelectorAll(".slides img").length;
  slideIndex = (slideIndex + n + totalSlides) % totalSlides; // Wrap-around logic
  showSlides();
}

// Function to navigate to specific slide when dot is clicked
function currentSlide(n) {
  clearInterval(interval); // Stop automatic switching when user interacts
  slideIndex = n;
  showSlides();
  interval = setInterval(() => changeSlide(1), 3000); // Restart auto switch after interaction
}

// Initialize the first slide as visible
showSlides();

let cardIndex = 0;
let cardInterval = setInterval(() => changeCard(1), 3000);

function showCard() {
  const card = document.querySelector(".card-slides");
  const dots = document.querySelectorAll(".dot-card");
  const totalCard = document.querySelectorAll(".card-slides .card").length;

  cardIndex = cardIndex % totalCard;
  card.style.transform = "translateX(" + (-cardIndex * 100)+ "%)";

  // Remove active class from all dots
  dots.forEach((dot) => {
    dot.classList.remove("active-dot-card");
  });
  dots[cardIndex].classList.add("active-dot-card");
}

function changeCard(n) {
  const totalCard = document.querySelectorAll(".card-slides .card").length;
  cardIndex = (cardIndex + n + totalCard) % totalCard;
  showCard();
}

function currentCard(n) {
  clearInterval(cardInterval);
  cardIndex = n;
  showCard();
  cardInterval = setInterval(() => changeCard(1), 3000);
}

showCard();
