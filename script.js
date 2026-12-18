/* =========================================
   Minimal JavaScript for Form Processing
   (Part 4: Shifting from Static to Dynamic)
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("inquiryForm");
    const confirmationBox = document.getElementById("confirmationBox");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); // Prevent page reload

            const name = document.getElementById("studentName").value.trim();
            const roll = document.getElementById("rollNo").value.trim();
            const email = document.getElementById("email").value.trim();
            const category = document.getElementById("category").value;

            confirmationBox.innerHTML =
                "<strong>Thank you, " + name + "!</strong><br>" +
                "Your inquiry under <strong>" + category + "</strong> (Roll No: " + roll + ") " +
                "has been recorded. A confirmation will be sent to <strong>" + email + "</strong>.";
            confirmationBox.style.display = "block";

            form.reset();
        });
    }
});