
"use strict";

/* Enable JavaScript animations */
document.documentElement.classList.add("js-ready");

/* MOBILE NAVIGATION */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", event => {
        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

/* SCROLL REVEAL ANIMATIONS */
const revealElements = document.querySelectorAll(`
    .section-label,
    .page-eyebrow,
    .hero-content,
    .hero-visual,
    .intro-section,
    .feature-strip,
    .home-service-card,
    .home-cta,
    .about-hero,
    .story-section,
    .vision-section,
    .values-section,
    .services-hero,
    .services-intro,
    .service-feature-card,
    .use-cases,
    .services-cta,
    .process-hero-content,
    .process-hero-art,
    .process-intro,
    .journey-step,
    .process-closing,
    .work-hero > *,
    .work-intro,
    .featured-work-card,
    .possibility-card,
    .work-cta,
    .contact-hero-content,
    .contact-visual,
    .contact-details-heading,
    .contact-option-card,
    .contact-bottom-cta
`);

revealElements.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${(index % 4) * 100}ms`;
});

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

/* AUTOMATIC COPYRIGHT YEAR */
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* NAVBAR SCROLL EFFECT */
const navbar = document.querySelector(".navbar");

let scrollScheduled = false;

window.addEventListener("scroll", () => {
    if (scrollScheduled) return;

    scrollScheduled = true;

    window.requestAnimationFrame(() => {
        if (navbar) {
            navbar.classList.toggle(
                "scrolled",
                window.scrollY > 40
            );
        }

        scrollScheduled = false;
    });
}, { passive: true });

/* PAGE LOADED */
window.addEventListener("load", () => {
    document.body.classList.add("page-loaded");
});
