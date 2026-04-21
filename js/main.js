/* =========================================
   MOBILE MENU TOGGLE
========================================= */

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/* =========================================
   NAVBAR SHADOW ON SCROLL
========================================= */

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 5px 20px rgba(0,255,255,0.2)";
    } else {
        navbar.style.boxShadow = "none";
    }
});




/* =========================================
   CONTACT FORM SUBMIT EFFECT
========================================= */

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const button = document.querySelector(".contact-btn");
    button.textContent = "Sending...";
    
    setTimeout(() => {
        button.textContent = "Message Sent ✓";
        button.style.background = "lime";
    }, 1500);
});

/* =========================================
   DARK / LIGHT MODE TOGGLE
========================================= */

const toggle = document.querySelector(".theme-toggle");
const body = document.body;

// Check for saved preference
if (localStorage.getItem("theme") === "light") {
    body.classList.add("light");
}

toggle.addEventListener("click", () => {
    body.classList.toggle("light");

    // Save preference
    if (body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
});


/* =========================================
   PAGE LOADER FADE OUT
========================================= */

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    preloader.style.opacity = "0";
    preloader.style.pointerEvents = "none";
    setTimeout(() => preloader.style.display = "none", 600);
});


/* =========================================
   SCROLL PROGRESS BAR
========================================= */

window.addEventListener("scroll", () => {

    const scrollBar = document.querySelector(".scroll-bar");

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    scrollBar.style.width = progress + "%";
});


/* =========================================
   ACTIVE NAVBAR SECTION
========================================= */

const sections = document.querySelectorAll("section");
const navLinksItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop &&
            scrollY < sectionTop + sectionHeight) {

            currentSection = section.getAttribute("id");
        }

    });

    navLinksItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });
});

/* =========================================
   HERO BUTTON SMOOTH SCROLL
========================================= */

const heroBtn = document.getElementById("hero-scroll");

heroBtn.addEventListener("click", () => {

    document.querySelector("#projects")
        .scrollIntoView({
            behavior: "smooth"
        });

});