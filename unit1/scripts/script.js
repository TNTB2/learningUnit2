// Slide 8 & 9: Adding a small JavaScript function

// Display an alert when the page loads (Exercise requirement)
window.onload = function() {
    alert("Welcome to your first web project! 🚀");
};

// Slide 9 Stretch Goal: Personalization
// Example: A button that changes the theme when clicked

document.getElementById("themeBtn").addEventListener("click", function() {
    // Toggle dark mode on/off
    document.body.classList.toggle("dark-theme");
});

// this is a code comment
// Define the dark theme styles using JavaScript (instead of separate CSS for demo purposes)
const styleOne = document.createElement("style");
styleOne.innerHTML = `
.dark-theme {
    background-color: #222;
    color: #f9f9f9;
}
.dark-theme h1 {
    color: #f9f9f9;
}
.dark-theme #themeBtn {
    background-color: #444;
}
`;
document.head.appendChild(styleOne);
