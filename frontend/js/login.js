
// =====================================
// FAMILY HEALTH - LOGIN VALIDATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("login-form");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Check empty fields
        if (email === "" || password === "") {
            alert("Please fill in all fields.");
            return;
        }

        // Check email format
        if (!emailInput.checkValidity()) {
            alert("Please enter a valid email address.");
            emailInput.focus();
            return;
        }

        // Check password length
        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            passwordInput.focus();
            return;
        }

        alert("Your information is valid! Login will be connected to the backend.");

    });

});

// =====================================
// REGISTER PAGE TRANSITION
// =====================================

const registerLink = document.querySelector(".register-prompt a");

registerLink.addEventListener("click", (event) => {
    event.preventDefault();

    const nextPage = registerLink.href;

    document.body.classList.add("page-exit");

    setTimeout(() => {
        window.location.href = nextPage;
    }, 450);
});