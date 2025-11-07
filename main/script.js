
// Image Slider JavaScript
let slideIndex = 1;
showSlides(slideIndex);

function moveSlide(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    const slides = document.querySelectorAll('.slides img');
    const dots = document.querySelectorAll('.dot');
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active-dot";
}

// Card Slider JavaScript
let cardIndex = 1;
showCards(cardIndex);

function moveCard(n) {
    showCards(cardIndex += n);
}

function currentCard(n) {
    showCards(cardIndex = n);
}

function showCards(n) {
    let i;
    const cards = document.querySelectorAll('.card');
    const dotsCard = document.querySelectorAll('.dot-card');
    if (n > cards.length) { cardIndex = 1 }
    if (n < 1) { cardIndex = cards.length }
    for (i = 0; i < cards.length; i++) {
        cards[i].style.display = "none";
    }
    for (i = 0; i < dotsCard.length; i++) {
        dotsCard[i].className = dotsCard[i].className.replace(" active-dot-card", "");
    }
    cards[cardIndex - 1].style.display = "block";
    dotsCard[cardIndex - 1].className += " active-dot-card";
}


