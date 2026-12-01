/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

function closeMenu() {

    if (!menuToggle || !navbar) return;

    navbar.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.textContent = "☰";

}


function openMenu() {

    if (!menuToggle || !navbar) return;

    navbar.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");


    menuToggle.textContent = "☰";

}


if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

}


/* =========================================
   2. CLOSE NAVIGATION AFTER CLICK
========================================= */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        closeMenu();

    });

});


/* =========================================
   3. CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", (event) => {

    if (!navbar || !menuToggle) return;

    const clickedInsideNavbar = navbar.contains(event.target);

    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideNavbar && !clickedMenuButton) {

        closeMenu();

    }

});


/* =========================================
   4. CLOSE MENU ON DESKTOP RESIZE
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

        closeMenu();

    }

});


/* =========================================
   5. AUTOMATIC COPYRIGHT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   6. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("main section");

const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -65% 0px",
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentSection = entry.target.id;

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentSection}`) {

                    link.classList.add("active");

                }

            });

        }

    });

}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});