document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("inquiryForm");
    const confirmationBox = document.getElementById("confirmationBox");
    const scriptURL = "https://script.google.com/macros/s/AKfycbyKKPrj2vPWvr1Vn2PTpuxTzKAmrV2O0TtJOn3s1LOZUrYMjNVBEEVyqwio2HunAJKp/exec"; 

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); // Page reload rokne ke liye

            const name = document.getElementById("studentName").value.trim();
            const roll = document.getElementById("rollNo").value.trim();
            const email = document.getElementById("email").value.trim();
            const category = document.getElementById("category").value;

            // Form ka data Google Sheet mein bhejna
            const formData = new FormData(form);
            fetch(scriptURL, { method: "POST", body: formData, mode: "no-cors" })
                .then(function () {
                    confirmationBox.innerHTML =
                        "<strong>Thank you, " + name + "!</strong><br>" +
                        "Your inquiry under <strong>" + category + "</strong> (Roll No: " + roll + ") " +
                        "has been saved. A confirmation will be sent to <strong>" + email + "</strong>.";
                    confirmationBox.style.display = "block";
                    form.reset();
                })
                .catch(function () {
                    confirmationBox.innerHTML = "<strong>Error:</strong> Could not submit. Please try again.";
                    confirmationBox.style.display = "block";
                });
        });
    }
});