/* ========================================
   DARK / LIGHT MODE
======================================== */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");


// Get saved theme or use system preference

function getInitialTheme() {

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {
        return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

}


// Apply theme

function applyTheme(theme) {

    document.documentElement.setAttribute("data-theme", theme);

    if (theme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Initialize theme

let currentTheme = getInitialTheme();

applyTheme(currentTheme);


// Toggle theme

themeToggle.addEventListener("click", () => {

    currentTheme = currentTheme === "light"
        ? "dark"
        : "light";

    applyTheme(currentTheme);

    localStorage.setItem(
        "portfolio-theme",
        currentTheme
    );

});



/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Open / close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close menu after clicking a navigation link

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close mobile menu when clicking outside

document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});



/* ========================================
   SCROLL REVEAL ANIMATION
======================================== */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (prefersReducedMotion) {

    // Show everything immediately if reduced motion is enabled

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

} else {

    // Observe elements as they enter the viewport

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

}



/* ========================================
   CURRENT YEAR IN FOOTER
======================================== */

const footerYear = document.querySelector(".footer p");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} ESWAR BODDETI`;

}