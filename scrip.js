// Show and hide password

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});


// Login form validation

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const pass = password.value;

    if (email === "" || pass === "") {

        message.style.color = "red";
        message.textContent = "Please fill all fields.";

    } else if (pass.length < 6) {

        message.style.color = "red";
        message.textContent = "Password must be at least 6 characters.";

    } else {

        message.style.color = "green";
        message.textContent = "Form validated successfully!";

    }

});
