// toggle elements
const login = document.querySelector(".login");
const signup = document.querySelector(".signup");
const name = document.querySelector(".name");
const loginButton = document.querySelector(".loginButton");

// login validation
const nameInput = document.querySelector(".nameinput");
const emailInput = document.querySelector(".emailinput");
const passwordInput = document.querySelector(".passwordinput");

// error message
const nameError = document.querySelector(".nameerror");
const emailError = document.querySelector(".emailerror");
const passwordError = document.querySelector(".passworderror");

// email check regex
const emailCheck = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const nameCheck = /^[a-zA-z]+/;

let signupMode = false;
let nameValid = false;
let emailValid = false;
let passwordValid = false;


function checkButtonState() {
    if (signupMode === true) {
        if (nameValid === true && emailValid === true && passwordValid === true) {
            loginButton.disabled = false;
        } else {
            loginButton.disabled = true;
        }
    } else {
        if (emailValid === true && passwordValid === true) {
            loginButton.disabled = false;
        } else {
            loginButton.disabled = true;
        }
    }
}

function resetForm() {
    nameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";

    nameValid = false;
    emailValid = false;
    passwordValid = false;

    nameError.style.display = "none";
    emailError.style.display = "none";
    passwordError.style.display = "none";

    checkButtonState();
}

// Initially disable button
loginButton.disabled = true;

login.addEventListener("click", function () {
    name.style.display = "none";
    loginButton.textContent = "Login";
    signupMode = false;
    resetForm();
});

signup.addEventListener("click", function () {
    name.style.display = "block";
    loginButton.textContent = "SignUp";
    signupMode = true;
    resetForm();
});

nameInput.addEventListener("input", function () {
    const nameInputCheck = nameInput.value.trim();
    if (nameInputCheck.length >= 2 && nameCheck.test(nameInputCheck)) {
        nameError.style.display = "none";
        nameValid = true;
    } else {
        nameError.style.display = "block";
        nameValid = false;
    }
    checkButtonState();
});

emailInput.addEventListener("input", function () {
    const emailInputCheck = emailInput.value;
    if (emailCheck.test(emailInputCheck)) {
        emailError.style.display = "none";
        emailValid = true;
    } else {
        emailError.style.display = "block";
        emailValid = false;
    }
    checkButtonState();
});

passwordInput.addEventListener("input", function () {
    if (passwordInput.value.length >= 6) {
        passwordError.style.display = "none";
        passwordValid = true;
    } else {
        passwordError.style.display = "block";
        passwordValid = false;
    }
    checkButtonState();
});

loginButton.addEventListener("click", function (e) {
    e.preventDefault();

    if (signupMode === true) {
        if (nameValid === false) nameError.style.display = "block";
        if (emailValid === false) emailError.style.display = "block";
        if (passwordValid === false) passwordError.style.display = "block";

        if (nameValid === true && emailValid === true && passwordValid === true) {
            alert("Registered successfully!");
            resetForm();
        }
    } else {
        nameError.style.display = "none";

        if (emailValid === false) emailError.style.display = "block";
        if (passwordValid === false) passwordError.style.display = "block";

        if (emailValid === true && passwordValid === true) {
            alert("Logged in successfully!");
            resetForm();
        }
    }
});



