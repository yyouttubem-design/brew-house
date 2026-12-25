const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
     if (window.scrollY > 30) {
     nav.classList.add("scrolled");
    }
     else {
     nav.classList.remove("scrolled");
    }
});








const cards = document.querySelectorAll(".review");

cards.forEach(card => {
    card.addEventListener("click", () => {
    card.classList.toggle("active");
});
});