document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get("name") || "Guest";
    const aadhaar = urlParams.get("aadhaar") || "123456789012";
    const phone = urlParams.get("phone") || "9876543210";
    const loanAmount = urlParams.get("loan") || "5000";

    document.getElementById("name").textContent = name;
    document.getElementById("aadhaar").textContent = aadhaar;
    document.getElementById("phone").textContent = phone;
    document.getElementById("loanAmount").textContent = loanAmount;
});

function redirectHome() {
    window.location.href = "https://www.bajajfinance.com/";
}
