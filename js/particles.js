/* =========================================
   ADVANCED PARTICLE BACKGROUND
========================================= */

const canvas = document.getElementById("particles-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let mouse = {
    x: null,
    y: null,
    radius: 120
};

/* =========================================
   PARTICLE CLASS
========================================= */

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.size = Math.random() * 3 + 1;

        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
    }

    update() {

        this.x += this.speedX;
        this.y += this.speedY;

        /* bounce edges */

        if (this.x < 0 || this.x > canvas.width) {
            this.speedX *= -1;
        }

        if (this.y < 0 || this.y > canvas.height) {
            this.speedY *= -1;
        }

        /* mouse interaction */

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
            this.x -= dx / 20;
            this.y -= dy / 20;
        }
    }

    draw() {
        ctx.fillStyle = "#00ffff";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

/* =========================================
   CREATE PARTICLES
========================================= */

function initParticles() {

    particles = [];

    const particleCount = Math.floor((canvas.width * canvas.height) / 9000);

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

/* =========================================
   CONNECT PARTICLES
========================================= */

function connectParticles() {

    for (let a = 0; a < particles.length; a++) {

        for (let b = a; b < particles.length; b++) {

            const dx = particles[a].x - particles[b].x;
            const dy = particles[a].y - particles[b].y;

            const distance = dx * dx + dy * dy;

            if (distance < 12000) {

                ctx.strokeStyle = "rgba(0,255,255,0.15)";
                ctx.lineWidth = 1;

                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }
}

/* =========================================
   ANIMATION LOOP
========================================= */

function animateParticles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    connectParticles();

    requestAnimationFrame(animateParticles);
}

/* =========================================
   MOUSE TRACKING
========================================= */

window.addEventListener("mousemove", (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

/* =========================================
   RESIZE HANDLING
========================================= */

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    initParticles();
});

/* =========================================
   INIT
========================================= */

initParticles();
animateParticles();