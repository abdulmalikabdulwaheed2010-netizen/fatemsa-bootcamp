// =============================
// MOBILE NAVIGATION
// =============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu when a navigation link is clicked

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// =============================
// COUNTDOWN TIMER
// =============================

// Event date: November 14, 2027
const eventDate = new Date("November 14, 2027 09:00:00").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = eventDate - now;


    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;

    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


// Update immediately

updateCountdown();


// Update every second

setInterval(updateCountdown, 1000);


// =============================
// REGISTRATION FORM
// =============================

const registrationForm =
    document.getElementById("registrationForm");

const formMessage =
    document.getElementById("formMessage");


registrationForm.addEventListener("submit", function (event) {

    // Prevent the page from reloading

    event.preventDefault();


    // Get form values

    const fullname =
        document.getElementById("fullname").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const interest =
        document.getElementById("interest").value;


    // Email validation

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Check name

    if (fullname.length < 3) {

        formMessage.textContent =
            "Please enter a valid full name.";

        formMessage.style.color = "#ff6b6b";

        return;

    }


    // Check email

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "#ff6b6b";

        return;

    }


    // Check phone

    if (phone.length < 7) {

        formMessage.textContent =
            "Please enter a valid phone number.";

        formMessage.style.color = "#ff6b6b";

        return;

    }


    // Check area of interest

    if (interest === "") {

        formMessage.textContent =
            "Please select your area of interest.";

        formMessage.style.color = "#ff6b6b";

        return;

    }


    // Successful validation

    formMessage.textContent =
        "Registration successful! Thank you for joining OGBTECH.";

    formMessage.style.color = "#00e6a0";


    // Clear form

    registrationForm.reset();

});