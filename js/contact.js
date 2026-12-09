const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const subjectError = document.getElementById("subjectError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");


contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    // Get input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Track validation status
    let isValid = true;

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    }

    else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }



    if (subject === "") {
        subjectError.textContent = "Please enter a subject.";
        isValid = false
    }


    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    }

    else if (message.length < 10) {
        messageError.textContent =  "Message must contain at least 10 characters.";
        isValid = false;
    }


    if (isValid) {
        successMessage.textContent = "Your message has been submitted successfully!";
        contactForm.reset();
    }

});
