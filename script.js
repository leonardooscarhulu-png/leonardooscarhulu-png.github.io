
document.addEventListener("DOMContentLoaded", () => {

    document.documentElement.classList.add("js-enabled");

    // Animasi nama
    const animatedNames = document.querySelectorAll(".animated-name");

    animatedNames.forEach((element) => {
        const text = element.dataset.text || element.textContent;
        element.innerHTML = "";

        [...text].forEach((character, index) => {
            const letter = document.createElement("span");
            letter.className = "letter";
            letter.textContent = character === " " ? "\u00A0" : character;
            letter.style.animationDelay = `${index * 0.08}s`;
            element.appendChild(letter);
        });
    });

    // Efek mengetik profesi
    const typedRole = document.getElementById("typedRole");

    if (typedRole) {
        const roles = [
            "Informatics Student",
            "Aspiring Developer",
            "Web Developer",
            "Tech Enthusiast"
        ];

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            typedRole.textContent = roles[0];
        } else {
            let roleIndex = 0;
            let characterIndex = 0;
            let deleting = false;

            function typeEffect() {
                const currentRole = roles[roleIndex];

                if (!deleting) {
                    typedRole.textContent = currentRole.substring(
                        0,
                        characterIndex + 1
                    );
                    characterIndex++;

                    if (characterIndex === currentRole.length) {
                        deleting = true;
                        setTimeout(typeEffect, 1500);
                        return;
                    }
                } else {
                    typedRole.textContent = currentRole.substring(
                        0,
                        characterIndex - 1
                    );
                    characterIndex--;

                    if (characterIndex === 0) {
                        deleting = false;
                        roleIndex = (roleIndex + 1) % roles.length;
                    }
                }

                setTimeout(typeEffect, deleting ? 55 : 100);
            }

            typeEffect();
        }
    }

    // Menu navigasi mobile
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });
    }

    // Animasi scroll
    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .skill-card, .project-card, .certificate-placeholder"
    );

    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
            element.classList.add("active");
        });
    } else {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach((element) => {
            observer.observe(element);
        });
    }

    // Tahun otomatis
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
