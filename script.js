// =============================
// Portfolio Template Script
// script.js
// =============================


// =============================
// Mobile Menu
// =============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// =============================
// Back To Top Button
// =============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "flex";

        topBtn.style.alignItems = "center";

        topBtn.style.justifyContent = "center";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =============================
// Scroll Reveal Animation
// =============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll("section").forEach((section) => {

    section.classList.add("hidden");

    observer.observe(section);

});


// =============================
// Navbar Blur On Scroll
// =============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(0,0,0,.55)";

    } else {

        header.style.background = "rgba(0,0,0,.25)";

    }

});


// =============================
// Active Navigation
// =============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("current");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("current");

        }

    });

});


// =============================
// Card Hover Animation
// =============================

document.querySelectorAll(".card, .project").forEach(item => {

    item.addEventListener("mousemove", (e) => {

        const rect = item.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        item.style.background =
            `radial-gradient(circle at ${x}px ${y}px,
            rgba(108,99,255,.18),
            rgba(255,255,255,.04))`;

    });

    item.addEventListener("mouseleave", () => {

        item.style.background = "rgba(255,255,255,.05)";

    });

});


// =============================
// Optional Loading Animation
// =============================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});