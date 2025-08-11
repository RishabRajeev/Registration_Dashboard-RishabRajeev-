const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // stop form from submitting

    let isValid = true;

    // Name validation
    const name = document.getElementById("name");
    const nameError = name.nextElementSibling;
    if (!/^[A-Za-z\s]+$/.test(name.value.trim())) {
        nameError.textContent = "Please enter a valid name";
        name.classList.add("error");
        isValid = false;
    } else {
        nameError.textContent = "";
        name.classList.remove("error");
    }

    // Email validation
    const email = document.getElementById("email");
    const emailError = email.nextElementSibling;
    if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email";
        email.classList.add("error");
        isValid = false;
    } else {
        emailError.textContent = "";
        email.classList.remove("error");
    }

    // Phone validation
    const phone = document.getElementById("phone");
    const phoneError = phone.nextElementSibling;
    if (!/^\d{10}$/.test(phone.value.trim())) {
        phoneError.textContent = "Enter 10 digit phone number";
        phone.classList.add("error");
        isValid = false;
    } else {
        phoneError.textContent = "";
        phone.classList.remove("error");
    }

    // Age validation
    const age = document.getElementById("age");
    const ageError = age.nextElementSibling;
    if (isNaN(age.value) || age.value < 18) {
        ageError.textContent = "Must be 18 or older";
        age.classList.add("error");
        isValid = false;
    } else {
        ageError.textContent = "";
        age.classList.remove("error");
    }

    // If valid, submit form
    if (isValid) {
        alert("Registration successful!");
        form.reset();
    }
});
