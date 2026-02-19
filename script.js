// Navbar scroll effect
window.addEventListener("scroll", function () {
    const nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        nav.style.background = "rgba(0,0,0,0.8)";
        nav.style.boxShadow = "0 0 20px gold";
    } else {
        nav.style.background = "transparent";
        nav.style.boxShadow = "none";
    }
});

// Reveal animation
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            el.style.transition = "all 1s ease";
        }
    });
}

reveals.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(80px)";
});

window.addEventListener("scroll", revealOnScroll);
