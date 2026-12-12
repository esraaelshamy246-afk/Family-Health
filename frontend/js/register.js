
// =====================================
// FAMILY HEALTH - REGISTER VALIDATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.getElementById("register-form");

    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("register-email");
    const passwordInput = document.getElementById("register-password");
    const confirmPasswordInput = document.getElementById("confirm-password");

    registerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill in all fields.");
            return;
        }

        if (!emailInput.checkValidity()) {
            alert("Please enter a valid email address.");
            emailInput.focus();
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            passwordInput.focus();
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            confirmPasswordInput.focus();
            return;
        }

        alert("Your information is valid! Registration will be connected to the backend.");

    });

});

// =====================================
// LOGIN PAGE TRANSITION
// =====================================

const loginLink = document.querySelector(".register-prompt a");

loginLink.addEventListener("click", (event) => {
    event.preventDefault();

    const nextPage = loginLink.href;

    document.body.classList.add("page-exit");

    setTimeout(() => {
        window.location.href = nextPage;
    }, 450);
});