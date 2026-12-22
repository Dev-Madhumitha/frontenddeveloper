
/* ==============================
   MOBILE NAVIGATION
============================== */

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");

    const icon = menuIcon.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Close menu after clicking a link

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");

        const icon = menuIcon.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});


/* ==============================
   TYPING ANIMATION
============================== */

const typingText = document.querySelector(".typing-text");

const words = [
    "Frontend Developer",
    "Web Developer",
    "Creative Coder"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


/* ==============================
   SCROLL REVEAL ANIMATION
============================== */

const revealElements = document.querySelectorAll(
    ".section-heading, .about-container, .skill-card, " +
    ".timeline-item, .project-card, .certificate-card, " +
    ".contact-container"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


/* ==============================
   ACTIVE NAVIGATION LINK
============================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* ==============================
   CONTACT FORM
============================== */

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill in all fields.");
        return;
    }

    const receiverEmail = "madhuabiaks2006@gmail.com";

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    const mailURL =
        `mailto:${receiverEmail}?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = mailURL;

});


/* ==============================
   FOOTER YEAR
============================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ==============================
   AMBIENT PARTICLE BACKGROUND
============================== */

const particleCanvas = document.getElementById("particle-trail");
const particleContext = particleCanvas.getContext("2d");
const particles = [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let canvasWidth = 0;
let canvasHeight = 0;
let particleFrame = null;

function getParticleCount() {
    if (canvasWidth < 550) return 35;
    if (canvasWidth < 850) return 55;
    if (canvasWidth < 1100) return 80;
    return 100;
}

function resizeParticleCanvas() {
    const scale = Math.min(window.devicePixelRatio || 1, 2);

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    particleCanvas.width = Math.floor(canvasWidth * scale);
    particleCanvas.height = Math.floor(canvasHeight * scale);
    particleCanvas.style.width = canvasWidth + "px";
    particleCanvas.style.height = canvasHeight + "px";
    particleContext.setTransform(scale, 0, 0, scale, 0, 0);

    createAmbientParticles();

    if (reducedMotion.matches && particleFrame === null) {
        drawAmbientParticles();
    }
}

function createAmbientParticles() {
    particles.length = 0;
    const targetCount = getParticleCount();

    for (let index = 0; index < targetCount; index++) {
        const sizeRoll = Math.random();
        let size;

        if (sizeRoll > 0.94) {
            size = 10 + Math.random() * 4;
        } else if (sizeRoll > 0.68) {
            size = 6 + Math.random() * 3;
        } else {
            size = 4 + Math.random() * 5;
        }

        const speed = 0.08 + Math.random() * 0.22;
        const angle = Math.random() * Math.PI * 2;
        const colorRoll = Math.random();

        particles.push({
            x: Math.random() * canvasWidth,
            y: Math.random() * canvasHeight,
            size,
            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,
            alpha: 0.38 + Math.random() * 0.42,
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: 0.008 + Math.random() * 0.012,
            color: colorRoll > 0.68
                ? "168, 221, 224"
                : colorRoll > 0.32
                    ? "56, 125, 136"
                    : "42, 95, 107"
        });
    }
}

function drawAmbientParticles() {
    particleContext.clearRect(0, 0, canvasWidth, canvasHeight);

    for (let index = 0; index < particles.length; index++) {
        const particle = particles[index];

        if (!reducedMotion.matches) {
            particle.x += particle.velocityX;
            particle.y += particle.velocityY;
            particle.pulse += particle.pulseSpeed;

            if (particle.x < -20) particle.x = canvasWidth + 20;
            if (particle.x > canvasWidth + 20) particle.x = -20;
            if (particle.y < -20) particle.y = canvasHeight + 20;
            if (particle.y > canvasHeight + 20) particle.y = -20;
        }

        const pulsedAlpha = particle.alpha * (0.82 + Math.sin(particle.pulse) * 0.18);
        const glowRadius = particle.size * 3.2;
        const glow = particleContext.createRadialGradient(
            particle.x,
            particle.y,
            0,
            particle.x,
            particle.y,
            glowRadius
        );

        glow.addColorStop(0, `rgba(${particle.color}, ${pulsedAlpha})`);
        glow.addColorStop(0.35, `rgba(${particle.color}, ${pulsedAlpha * 0.7})`);
        glow.addColorStop(1, `rgba(${particle.color}, 0)`);

        particleContext.beginPath();
        particleContext.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2);
        particleContext.fillStyle = glow;
        particleContext.fill();

        particleContext.beginPath();
        particleContext.arc(particle.x, particle.y, particle.size * 0.55, 0, Math.PI * 2);
        particleContext.fillStyle = `rgba(${particle.color}, ${Math.min(1, pulsedAlpha + 0.18)})`;
        particleContext.fill();
    }

    for (let first = 0; first < particles.length; first++) {
        for (let second = first + 1; second < particles.length; second++) {
            const particleA = particles[first];
            const particleB = particles[second];
            const distanceX = particleA.x - particleB.x;
            const distanceY = particleA.y - particleB.y;
            const distance = Math.hypot(distanceX, distanceY);

            if (distance < 125) {
                const lineAlpha = (1 - distance / 125) * 0.14;

                particleContext.beginPath();
                particleContext.moveTo(particleA.x, particleA.y);
                particleContext.lineTo(particleB.x, particleB.y);
                particleContext.strokeStyle = `rgba(168, 221, 224, ${lineAlpha})`;
                particleContext.lineWidth = 0.7;
                particleContext.stroke();
            }
        }
    }
}

function animateAmbientParticles() {
    drawAmbientParticles();

    if (!reducedMotion.matches) {
        particleFrame = window.requestAnimationFrame(animateAmbientParticles);
    } else {
        particleFrame = null;
    }
}

function updateAmbientMotion() {
    if (particleFrame !== null) {
        window.cancelAnimationFrame(particleFrame);
        particleFrame = null;
    }

    animateAmbientParticles();
}

window.addEventListener("resize", resizeParticleCanvas);
reducedMotion.addEventListener("change", updateAmbientMotion);

resizeParticleCanvas();
animateAmbientParticles();


/* ==============================
   PROJECT LINK PLACEHOLDER
============================== */

// Add your actual GitHub project URLs
// to the project links in index.html.

