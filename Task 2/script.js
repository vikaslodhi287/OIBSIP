// ========== Mobile Menu Toggle ==========
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
mobileMenu.classList.toggle("show");
});

// Mobile menu link pe click -> menu close
mobileMenu.querySelectorAll("a").forEach((link) => {
link.addEventListener("click", () => {
    mobileMenu.classList.remove("show");
});
});

// ========== Theme Toggle ==========
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Pehle se saved theme (localStorage)
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
body.classList.add("light");
themeToggle.textContent = "🌙";
} else {
themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
body.classList.toggle("light");
const isLight = body.classList.contains("light");
themeToggle.textContent = isLight ? "🌙" : "☀";
localStorage.setItem("theme", isLight ? "light" : "dark");
});

// ========== Scroll Reveal ==========
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
(entries) => {
    entries.forEach((entry) => {
    if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Once visible, phir observe ki zarurat nahi
        observer.unobserve(entry.target);
    }
    });
},
{
    threshold: 0.15,
}
);

revealElements.forEach((el) => observer.observe(el));