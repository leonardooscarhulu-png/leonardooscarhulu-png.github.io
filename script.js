
document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("js-enabled");

    // Animasi nama berulang
    function animateName() {
        const names = document.querySelectorAll(".animated-name");

        names.forEach((name) => {
            const text = name.dataset.text || name.textContent.trim();

            name.innerHTML = "";

            [...text].forEach((letter, index) => {
                const span = document.createElement("span");
                span.classList.add("letter");
                span.textContent = letter === " " ? "\u00A0" : letter;
                span.style.animationDelay = `${index * 0.08}s`;

                name.appendChild(span);
            });
        });
    }

    animateName();

    setInterval(() => {
        animateName();
    }, 8000);

    // Animasi mengetik profesi
    const typedRole = document.getElementById("typedRole");

    if (typedRole) {
        const roles = [
            "Informatics Student",
            "Aspiring Developer",
            "Web Developer",
            "Tech Enthusiast"
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (!deleting) {
                typedRole.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentRole.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1800);
                    return;
                }
            } else {
                typedRole.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    deleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                }
            }

            setTimeout(typeEffect, deleting ? 50 : 100);
        }

        typeEffect();
    }

    // Menu navigasi mobile
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });
    }

    // Animasi ketika halaman di-scroll
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }
            });
        }, {
            threshold: 0.15
        });

        revealElements.forEach((element) => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("active");
        });
    }

    // Tahun otomatis pada footer
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
});
