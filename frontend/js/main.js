
// ===== ABOUT SCROLL REVEAL =====

const revealElements = document.querySelectorAll(
    '.about-visual, .about-content, .about-stats > div'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


// ===== FLOATING SCROLL BUTTON =====

const scrollToggle = document.getElementById('scrollToggle');
const scrollArrow = document.getElementById('scrollArrow');

if (scrollToggle) {
    scrollToggle.addEventListener('click', function () {

        if (window.scrollY < 100) {
            document.querySelector('.site-footer').scrollIntoView({
                behavior: 'smooth'
            });
        } else {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });

    window.addEventListener('scroll', function () {
        if (window.scrollY < 100) {
            scrollArrow.textContent = '↓';
            scrollToggle.setAttribute('aria-label', 'Scroll down');
        } else {
            scrollArrow.textContent = '↑';
            scrollToggle.setAttribute('aria-label', 'Scroll up');
        }
    });
}


// ===== FAMILY HEALTH CONTACT FORM =====

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contact-form");
    const successState = document.getElementById("success-state");
    const submitBtn = document.getElementById("submit-btn");
    const resetBtn = document.getElementById("reset-btn");

    if (!form) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("website");
    const messageInput = document.getElementById("message");

    // Validation

    function showError(input, message) {
        const error = document.getElementById(input.id + "-error");

        input.classList.add("invalid");
        error.textContent = message;
        error.hidden = false;
    }

    function clearError(input) {
        const error = document.getElementById(input.id + "-error");

        input.classList.remove("invalid");
        error.textContent = "";
        error.hidden = true;
    }

    function validateName() {
        const value = nameInput.value.trim();

        if (value.length < 2) {
            showError(nameInput, "Please enter your name.");
            return false;
        }

        clearError(nameInput);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!pattern.test(value)) {
            showError(emailInput, "Please enter a valid email address.");
            return false;
        }

        clearError(emailInput);
        return true;
    }

    function validateSubject() {
        clearError(subjectInput);
        return true;
    }

    function validateMessage() {
        if (messageInput.value.trim().length < 10) {
            showError(messageInput, "Message must be at least 10 characters.");
            return false;
        }

        clearError(messageInput);
        return true;
    }

    // Validate while typing

    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    subjectInput.addEventListener("input", validateSubject);
    messageInput.addEventListener("input", validateMessage);

    // Submit Form

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const isValid =
            validateName() &
            validateEmail() &
            validateSubject() &
            validateMessage();

        if (!isValid) return;

        document.getElementById("summary-name").textContent =
            nameInput.value.trim();

        document.getElementById("summary-email").textContent =
            emailInput.value.trim();

        form.hidden = true;
        successState.hidden = false;
    });

    // Reset Form

    resetBtn.addEventListener("click", function () {
        form.reset();

        [nameInput, emailInput, subjectInput, messageInput]
            .forEach(clearError);

        successState.hidden = true;
        form.hidden = false;
    });

    // Copy Email

    document.querySelectorAll(".copy-btn").forEach(button => {

        button.addEventListener("click", async function () {

            const text = this.dataset.copy;

            try {
                await navigator.clipboard.writeText(text);

                this.classList.add("copied");

                setTimeout(() => {
                    this.classList.remove("copied");
                }, 1800);

            } catch (error) {
                console.error("Could not copy email:", error);
            }

        });

    });

});


// =================================
// RESPONSIVE HAMBURGER MENU
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }
});
