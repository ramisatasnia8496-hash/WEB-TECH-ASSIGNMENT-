const form = document.getElementById("signupForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();
    let confirmPass = document.getElementById("confirmPassword").value.trim();
    let phone = document.getElementById("phone").value.trim();

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passError").innerText = "";
    document.getElementById("confirmError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("successMsg").innerText = "";

    if (name === "") {
        document.getElementById("nameError").innerText = "Full name required";
        valid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Invalid email format";
        valid = false;
    }

    if (pass.length < 6) {
        document.getElementById("passError").innerText = "Password must be at least 6 characters";
        valid = false;
    }

    if (pass !== confirmPass) {
        document.getElementById("confirmError").innerText = "Passwords do not match";
        valid = false;
    }

    if (isNaN(phone) || phone === "") {
        document.getElementById("phoneError").innerText = "Phone must contain digits only";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMsg").innerText = "Registration Successful!";
    }
});
