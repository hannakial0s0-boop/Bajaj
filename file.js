document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        window.location.href = "confirmation.html?" + new URLSearchParams({
            name: document.getElementById("name").value,
            aadhaar: document.getElementById("aadhaar").value,
            phone: document.getElementById("phone").value
        });
    });
});
