document.getElementById("collectInfoButton").addEventListener("click", function() {
    const email = document.getElementById("email");
    const emailConfirm = document.getElementById("emailConfirm");

    if (email.value !== emailConfirm.value) {
        alert("Email addresses do not match - please try again.");
    }
});
