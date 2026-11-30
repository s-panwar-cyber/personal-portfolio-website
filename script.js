
// Get the contact form
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    // Stop the form from refreshing the page
    event.preventDefault();

    // Get values entered by the user
    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        result.style.color = "red";
        result.innerHTML = "Please fill in all the fields.";

    }

    // Check email format
    else if (!email.includes("@") || !email.includes(".")) {

        result.style.color = "red";
        result.innerHTML = "Please enter a valid email address.";

    }

    // If everything is correct
    else {

        result.style.color = "green";
        result.innerHTML = "Thank you! Your form is valid.";

        // Clear the form
        document.getElementById("contactForm").reset();

    }

});
