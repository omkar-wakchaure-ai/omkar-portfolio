// ======================================
// SUBTLE CARD SPOTLIGHT (micro-interaction)
// ======================================
document.addEventListener("DOMContentLoaded", () => {
    const headlineWords = document.querySelectorAll(".home-content h1 .drop-word");
    let letterIndex = 0;

    headlineWords.forEach((word) => {
        const letters = Array.from(word.textContent, (character) => {
            const letter = document.createElement("span");
            letter.className = "drop-letter";
            letter.textContent = character;
            letter.style.setProperty("--letter-index", letterIndex++);
            return letter;
        });

        word.replaceChildren(...letters);
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const cards = document.querySelectorAll(
        ".project-card, .skill-card, .achievement-card, .certificate-card, .education-card"
    );

    cards.forEach((card) => {
        card.classList.add("card-spotlight");

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.removeProperty("--mx");
            card.style.removeProperty("--my");
        });
    });
});

// ======================================
// PROJECT CARDS STAGGERED DROP-IN
// ======================================
document.addEventListener("DOMContentLoaded", () => {
    const projectsSection = document.querySelector("#projects");
    const projectCards = Array.from(document.querySelectorAll("#projects .project-card"));
    if (!projectsSection || !projectCards.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        projectCards.forEach((card) => card.classList.add("drop-visible", "drop-done"));
        return;
    }

    projectCards.forEach((card) => {
        card.addEventListener("animationend", (e) => {
            if (e.animationName === "projectDropIn") {
                card.classList.add("drop-done");
            }
        }, { once: true });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            projectCards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.25}s`;
                card.classList.add("drop-visible");
            });
            observer.unobserve(projectsSection);
        });
    }, { threshold: 0.15 });

    observer.observe(projectsSection);
});
