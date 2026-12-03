
// ===================================
// 1. DARK / LIGHT MODE
// ===================================

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme or use dark theme by default
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    body.classList.add("light-theme");
}

// Update theme button icon
function updateThemeButton() {
    if (!themeToggle) return;

    const isLight = body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☀️" : "🌙";
    themeToggle.setAttribute("aria-label", 
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
    themeToggle.setAttribute("aria-pressed", String(isLight));
}

updateThemeButton();

// Toggle theme when button is clicked
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("light-theme");

        const currentTheme = body.classList.contains("light-theme")
            ? "light"
            : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeButton();
    });
}


// ===================================
// 2. ACTIVE NAVIGATION LINK
// ===================================

const currentPage = window.location.pathname.split("/").pop() || "index.html";

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});


// ===================================
// 3. SMOOTH SCROLLING
// ===================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// ===================================
// 4. CONTACT FORM VALIDATION
// ===================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formStatus = document.getElementById("formStatus");

        if (name.length < 2) {
            formStatus.textContent = "Please enter a valid name.";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formStatus.textContent = "Please enter a valid email.";
            return;
        }

        if (subject.length === 0 || message.length < 10) {
            formStatus.textContent = "Please complete all fields correctly.";
            return;
        }

        formStatus.textContent =
            "Validation successful! This is a demo form. Message not sent.";

        contactForm.reset();

    });

}
