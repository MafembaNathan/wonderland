// Navigation Bar and Hamburger Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navbar = document.querySelector(".nav__list");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navbar.classList.toggle("open");
});

// Sticky Navigation Effect on Scroll
const nav = document.querySelector(".header__wrapper");

window.addEventListener("scroll", () => {
    if (document.documentElement.scrollTop > 20) {
        nav.classList.add("sticky");
    } else {
        nav.classList.remove("sticky");
    }
});