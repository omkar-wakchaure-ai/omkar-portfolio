
// ======================================
// LOAD TRIGGER GUARD (Ensures execution)
// ======================================
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        if (typeof initializeLogoSlideshow === "function") {
            initializeLogoSlideshow();
        }
    });
} else if (typeof initializeLogoSlideshow === "function") {
    initializeLogoSlideshow();
}

// ======================================
// ACTIVE NAVIGATION Tracking
// ======================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const updateActiveNav = () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
};

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("load", updateActiveNav);
updateActiveNav();

// ======================================
// SMOOTH SCROLL ROUTERS
// ======================================
const scrollBehavior = () => reduceMotion.matches ? "auto" : "smooth";

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: scrollBehavior() });
        }
    });
});

document.querySelectorAll(".btn, .btn2").forEach(button => {
    const href = button.getAttribute("href");
    if (href && href.startsWith("#")) {
        button.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(href);
            if(target) {
                target.scrollIntoView({ behavior: scrollBehavior() });
            }
        });
    }
});
// ======================================
// CERTIFICATE FILTER ENGINE + SHOW MORE
// ======================================

document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const certificateCards = document.querySelectorAll(".certificate-card");
    const showMoreBtn = document.getElementById("showMoreBtn");
    const VISIBLE_LIMIT = 8;

    let currentFilter = "all";
    let showAll = false;

    const setCardVisibility = (card, visible) => {
        clearTimeout(card._hideTimer);
        if (visible) {
            card.style.display = "flex";
            requestAnimationFrame(() => {
                card.classList.remove("is-hidden");
            });
        } else {
            card.classList.add("is-hidden");
            card._hideTimer = setTimeout(() => {
                if (card.classList.contains("is-hidden")) {
                    card.style.display = "none";
                }
            }, 300);
        }
    };

    const applyFilters = () => {
        let matchingCount = 0;

        certificateCards.forEach(card => {
            const cardCategory = card.getAttribute("data-category");
            const matches = currentFilter === "all" || cardCategory === currentFilter;

            if (!matches) {
                setCardVisibility(card, false);
                return;
            }

            matchingCount++;

            if (currentFilter === "all" && !showAll && matchingCount > VISIBLE_LIMIT) {
                setCardVisibility(card, false);
            } else {
                setCardVisibility(card, true);
            }
        });

        if (showMoreBtn) {
            const needsToggle = currentFilter === "all" && certificateCards.length > VISIBLE_LIMIT;
            showMoreBtn.style.display = needsToggle ? "inline-flex" : "none";
            showMoreBtn.textContent = showAll ? "Show Less" : "Show More";
        }
    };

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            currentFilter = button.getAttribute("data-filter");
            showAll = false;
            applyFilters();
        });
    });

    if (showMoreBtn) {
        showMoreBtn.addEventListener("click", () => {
            showAll = !showAll;
            applyFilters();
        });
    }

    applyFilters();
});

// ======================================
// CERTIFICATE LIGHTBOX
// ======================================

document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById("certificateLightbox");
    if (!lightbox) return;

    const lightboxImg = lightbox.querySelector(".lightbox-img");
    const closeTargets = lightbox.querySelectorAll("[data-lightbox-close]");

    const openLightbox = (src, alt) => {
        lightboxImg.src = src;
        lightboxImg.alt = alt || "Certificate preview";
        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("lightbox-open");
    };

    const closeLightbox = () => {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("lightbox-open");
        setTimeout(() => {
            lightboxImg.src = "";
        }, 300);
    };

    document.querySelectorAll(".certificate-card").forEach(card => {
        const img = card.querySelector(".certificate-image img");
        const viewBtn = card.querySelector(".certificate-btn");
        const thumb = card.querySelector(".certificate-image");

        const open = () => {
            if (img) openLightbox(img.src, img.alt);
        };

        if (thumb) thumb.addEventListener("click", open);
        if (viewBtn) viewBtn.addEventListener("click", open);
    });

    closeTargets.forEach(target => target.addEventListener("click", closeLightbox));

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });
});

// ======================================
// DUAL-CIRCLE CURSOR CONTROLLER
// ======================================
document.addEventListener("DOMContentLoaded", () => {
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (cursorDot && cursorOutline) {
        window.addEventListener("mousemove", (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Instantly maps the core point
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Maps the outer ring (CSS transitions handle the lag interpolation)
            cursorOutline.style.left = `${posX}px`;
            cursorOutline.style.top = `${posY}px`;
        });

        // Detect all links, buttons, and filter tabs for dynamic click scaling
        const interactives = document.querySelectorAll("a, button, .filter-btn, .certificate-btn");
        
        interactives.forEach(elem => {
            elem.addEventListener("mouseenter", () => {
                document.body.classList.add("cursor-hover-active");
            });
            elem.addEventListener("mouseleave", () => {
                document.body.classList.remove("cursor-hover-active");
            });
        });
    }
});