
$(document).ready(function() {

    // Contact form validation

    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {

            $("#result")
                .text("Please fill all the fields.")
                .css("color", "red");

        } else {

            $("#result")
                .text("Thank you! Your form is validated successfully.")
                .css("color", "green");

            $("#contactForm")[0].reset();
        }

    });

    // Welcome message in console

    console.log("Welcome to Bindu's Portfolio Website!");

});
