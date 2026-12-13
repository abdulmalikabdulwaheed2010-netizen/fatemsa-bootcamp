// ===================================
// MOBILE NAVIGATION
// ===================================

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

// Create mobile menu button
const menuButton = document.createElement("button");

menuButton.textContent = "☰";
menuButton.classList.add("menu-button");

menuButton.setAttribute("aria-label", "Toggle navigation");
menuButton.setAttribute("aria-expanded", "false");

navbar.appendChild(menuButton);

// Toggle navigation menu
menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a link
navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");

    });

});


// ===================================
// CONTACT FORM
// ===================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = contactForm.querySelector(
            'input[type="text"]'
        ).value.trim();

        const email = contactForm.querySelector(
            'input[type="email"]'
        ).value.trim();

        const message = contactForm.querySelector(
            "textarea"
        ).value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please fill in all the fields.";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            formStatus.textContent = "Please enter a valid email address.";
            return;
        }

        formStatus.textContent =
            `Thank you, ${name}! Your message has been received.`;
        contactForm.reset();

    });

}


// ===================================
// FOOTER YEAR
// ===================================

const footer = document.querySelector("footer");

if (footer) {

    footer.innerHTML = `
        <p>&copy; ${new Date().getFullYear()}
        Moriam. All Rights Reserved.</p>
    `;

}
    