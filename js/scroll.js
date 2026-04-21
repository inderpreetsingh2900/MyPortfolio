/* =========================================
   SCROLL REVEAL USING INTERSECTION OBSERVER
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2
    }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* =========================================
   TECH SKILLS PROGRESS BAR ANIMATION
========================================= */

const techSection = document.querySelector("#tech-skills");
const progressBars = document.querySelectorAll(".progress-bar");

const skillsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {

                progressBars.forEach((bar) => {
                    const value = bar.getAttribute("data-progress");
                    bar.style.width = value;
                });

                skillsObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.3
    }
);

skillsObserver.observe(techSection);