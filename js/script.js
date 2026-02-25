// Welcome Message Dynamic
document.addEventListener("DOMContentLoaded", function () {
    const welcomeText = document.querySelector(".main-content h1");

    if (welcomeText) {
        const username = "Saijal";
        welcomeText.textContent = `Welcome Back, ${username} 👋`;
    }
});
// Select elements
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

  togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.innerHTML = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.innerHTML = "Show";
    }
});

// Login validation
loginBtn.addEventListener("click", function () {
    const email = document.querySelector("input[type='email']").value;
    const password = passwordInput.value;

    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    if (!email.includes("@")) {
        alert("Enter valid email");
        return;
    }

    alert("Login Successful (Demo)");
});