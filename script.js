const form = document.getElementById("registrationForm");
const formStatus = document.getElementById("formStatus");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const phoneInput = document.getElementById("phone");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const phoneError = document.getElementById("phoneError");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DIGITS_ONLY_PATTERN = /^[0-9]+$/;

/**
 * Updates an input's validation state, ARIA flag, and error text.
 * @param {HTMLInputElement} inputEl
 * @param {HTMLElement} errorEl
 * @param {string} message
 * @returns {boolean} True when the field has no validation error.
 */
function setFieldState(inputEl, errorEl, message) {
  const isValid = message === "";
  errorEl.textContent = message;
  inputEl.classList.toggle("invalid", !isValid);
  inputEl.classList.toggle("valid", isValid);
  inputEl.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

function validateName() {
  const value = nameInput.value.trim();
  if (value === "") {
    return setFieldState(nameInput, nameError, "Name is required");
  }
  if (value.length < 2) {
    return setFieldState(
      nameInput,
      nameError,
      "Name must be at least 2 characters"
    );
  }
  return setFieldState(nameInput, nameError, "");
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === "") {
    return setFieldState(emailInput, emailError, "Email is required");
  }
  if (!EMAIL_PATTERN.test(value)) {
    return setFieldState(emailInput, emailError, "Enter a valid email");
  }
  return setFieldState(emailInput, emailError, "");
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.trim() === "") {
    return setFieldState(passwordInput, passwordError, "Password is required");
  }
  if (value.length < 8) {
    return setFieldState(
      passwordInput,
      passwordError,
      "Password must be at least 8 characters"
    );
  }
  return setFieldState(passwordInput, passwordError, "");
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (value === "") {
    return setFieldState(
      confirmPasswordInput,
      confirmPasswordError,
      "Please confirm your password"
    );
  }
  if (value !== passwordInput.value) {
    return setFieldState(
      confirmPasswordInput,
      confirmPasswordError,
      "Passwords do not match"
    );
  }
  return setFieldState(confirmPasswordInput, confirmPasswordError, "");
}

function validatePhone() {
  const value = phoneInput.value.trim();
  if (value === "") {
    return setFieldState(phoneInput, phoneError, "Phone number is required");
  }
  if (!DIGITS_ONLY_PATTERN.test(value)) {
    return setFieldState(
      phoneInput,
      phoneError,
      "Phone number must contain only numbers"
    );
  }
  if (value.length < 10 || value.length > 15) {
    return setFieldState(
      phoneInput,
      phoneError,
      "Phone number must be between 10 and 15 digits"
    );
  }
  return setFieldState(phoneInput, phoneError, "");
}

const fields = [
  { input: nameInput, error: nameError, validate: validateName },
  { input: emailInput, error: emailError, validate: validateEmail },
  { input: passwordInput, error: passwordError, validate: validatePassword },
  {
    input: confirmPasswordInput,
    error: confirmPasswordError,
    validate: validateConfirmPassword,
  },
  { input: phoneInput, error: phoneError, validate: validatePhone },
];

function clearFormStatus() {
  formStatus.textContent = "";
  formStatus.className = "form-status";
}

function resetValidationStates() {
  fields.forEach(({ input, error }) => {
    input.classList.remove("valid", "invalid");
    input.removeAttribute("aria-invalid");
    error.textContent = "";
  });
}

fields.forEach(({ input, validate }) => {
  input.addEventListener("blur", () => {
    input.dataset.touched = "true";
    validate();
  });

  input.addEventListener("input", () => {
    clearFormStatus();

    // Re-validate confirmPassword when password changes if confirmPassword already has input.
    if (
      input === passwordInput &&
      (confirmPasswordInput.value !== "" ||
        confirmPasswordInput.dataset.touched === "true")
    ) {
      validateConfirmPassword();
    }

    if (input.dataset.touched === "true" || input.classList.contains("invalid")) {
      validate();
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let firstInvalidInput = null;
  let allValid = true;

  fields.forEach(({ input, validate }) => {
    input.dataset.touched = "true";
    const isFieldValid = validate();
    if (!isFieldValid) {
      allValid = false;
      if (!firstInvalidInput) {
        firstInvalidInput = input;
      }
    }
  });

  if (!allValid) {
    formStatus.textContent = "Please fix the highlighted errors before submitting.";
    formStatus.className = "form-status error";
    firstInvalidInput.focus();
    return;
  }

  form.reset();
  fields.forEach(({ input }) => {
    delete input.dataset.touched;
  });
  resetValidationStates();

  formStatus.textContent = "Registration successful!";
  formStatus.className = "form-status success";
});
