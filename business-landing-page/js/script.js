
/* =====================================
   1. MOBILE NAVIGATION
===================================== */

// Get HTML elements
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

// Open and close mobile menu
menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    // Update accessibility attribute
    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change menu icon
    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking navigation link
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// Close menu when Escape key is pressed
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    }

});


/* =====================================
   2. CONTACT FORM VALIDATION
===================================== */

// Get contact form elements
const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");


// Handle form submission
contactForm.addEventListener("submit", function (event) {

    // Prevent page reload
    event.preventDefault();

    // Check form validity
    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }

    // Display success message
    formMessage.textContent =
        "Thank you! Your message has been submitted successfully.";

    formMessage.style.color = "#00c6ff";

    // Clear form fields
    contactForm.reset();

});


/* =====================================
   3. CURRENT YEAR
===================================== */

// Get current year
const currentYear = new Date().getFullYear();

// Update copyright year
const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.innerHTML =
        `&copy; ${currentYear} NexaAI. All Rights Reserved.`;

}


/* =====================================
   4. CONSOLE MESSAGE
===================================== */

console.log("NexaAI Website JavaScript Loaded Successfully!");
