const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section");
function updateThemeIcon() {
    const isDark = body.classList.contains("dark");
    if (themeToggle) {
        themeToggle.textContent = isDark ? "☀" : "☾";
        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );
    }
}
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
    body.classList.add("dark");
} else {
    body.classList.remove("dark");
}
updateThemeIcon();
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        const currentTheme = body.classList.contains("dark")
            ? "dark"
            : "light";
        localStorage.setItem(
            "portfolio-theme",
            currentTheme
        );
        updateThemeIcon();
    });
}
function closeMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );
}
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}
navItems.forEach(link => {
    link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");
        if (!targetId || !targetId.startsWith("#")) return;
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            event.preventDefault();
            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
            history.replaceState(null, "", targetId);
        }
        closeMenu();
    });
});
function updateActiveLink() {
    let currentSection = "";
    const scrollPosition = window.scrollY + 180;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });
    navItems.forEach(link => {
        link.classList.remove("active-link");
        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("active-link");
        }
    });
}
window.addEventListener("scroll", updateActiveLink);
updateActiveLink();
const revealElements = document.querySelectorAll(
    ".section-label, .section-heading, " +
    ".about-layout, .identity-item, " +
    ".education-item, .skill-item, " +
    ".work-card, .business-content, " +
    ".business-mark, .contact-content"
);
revealElements.forEach(element => {
    element.classList.add("reveal");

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
            threshold: 0.12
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
const yearElement = document.getElementById("currentYear");
if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
document.addEventListener("click", event => {
    if (!menuToggle || !navLinks) return;
    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);
    if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
    }
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});
window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});
console.log("Jannatul's Portfolio JavaScript Loaded Successfully!");
