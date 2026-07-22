const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");


// Open and close menu
menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// Close menu when scrolling
window.addEventListener("scroll", () => {
    navLinks.classList.remove("active");
});