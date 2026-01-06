// Greeting and Date
const greeting = document.getElementById("greeting");
const dateDisplay = document.getElementById("date");

if (greeting && dateDisplay) {
    const hour = new Date().getHours();
    let message = "Hello";

    if (hour < 12) message = "Good morning";
    else if (hour < 18) message = "Good afternoon";
    else message = "Good evening";

    greeting.textContent = message + " 👋";
    dateDisplay.textContent = new Date().toDateString();
}

// Shopping Cart
let cartCount = 0;
function addToCart() {
    cartCount++;
    document.getElementById("cartCount").textContent = cartCount;
}

// Form Validation
const form = document.getElementById("contactForm");
if (form) {
    form.addEventListener("submit", function (e) {
        const email = document.getElementById("email").value;

        if (!email.includes("@")) {
            alert("Please enter a valid email address.");
            e.preventDefault();
        } else {
            alert("Message sent successfully!");
        }
    });
}

// Theme Toggle
const toggleBtn = document.getElementById("themeToggle");
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
}
