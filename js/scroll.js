// =========================
// SCROLL REVEAL ANIMATION
// =========================
document.addEventListener("DOMContentLoaded", () => {
    const selector = [
        ".title",
        ".home-content",
        ".home-image",
        ".skill-card",
        ".project-card",
        ".timeline-item",
        ".certificate-filters",
        ".certificate-card",
        ".achievement-card",
        ".info-box",
        ".contact-container",
        ".resume-box",
        ".certificate-more-wrap"
    ].join(", ");

    const elements = Array.from(document.querySelectorAll(selector));
    if (!elements.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    elements.forEach((element) => {
        element.classList.add("reveal");
        const siblings = Array.from(element.parentElement.children).filter(
            (child) => child.classList.contains("reveal")
        );
        const index = siblings.indexOf(element);
        element.style.animationDelay = `${Math.min(index * 60, 320)}ms`;
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
        elements.forEach((element) => element.classList.add("show"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px"
    });

    elements.forEach((element) => observer.observe(element));
});

// =========================
// SIDEBAR SHADOW ON SCROLL
// =========================
window.addEventListener("scroll", () => {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    if (window.scrollY > 20) {
        sidebar.style.boxShadow = "0 10px 32px -18px rgba(15, 23, 42, 0.2)";
    } else {
        sidebar.style.boxShadow = "";
    }
}, { passive: true });
