const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copy-btn");
const generateBtn = document.getElementById("generate-btn");

const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");

const uppercaseCheck = document.getElementById("uppercase");
const lowercaseCheck = document.getElementById("lowercase");
const numbersCheck = document.getElementById("numbers");
const symbolsCheck = document.getElementById("symbols");

const strengthText = document.getElementById("strength");

lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
    if (passwordInput.value === "") {
        alert("Generate a password first.");
        return;
    }

    navigator.clipboard.writeText(passwordInput.value);
    alert("Password copied successfully.");
});

function generatePassword() {
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+";

    let allowedChars = "";

    if (uppercaseCheck.checked) {
        allowedChars += upperChars;
    }

    if (lowercaseCheck.checked) {
        allowedChars += lowerChars;
    }

    if (numbersCheck.checked) {
        allowedChars += numberChars;
    }

    if (symbolsCheck.checked) {
        allowedChars += symbolChars;
    }

    if (allowedChars === "") {
        alert("Please select at least one option.");
        return;
    }

    let password = "";

    for (let i = 0; i < lengthSlider.value; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    passwordInput.value = password;

    updateStrength(password);
}

function updateStrength(password) {
    if (password.length < 8) {
        strengthText.textContent = "Weak";
    } else if (password.length < 15) {
        strengthText.textContent = "Medium";
    } else {
        strengthText.textContent = "Strong";
    }
}