// ======================================
// SUBTLE CARD SPOTLIGHT (micro-interaction)
// ======================================
document.addEventListener("DOMContentLoaded", () => {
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
