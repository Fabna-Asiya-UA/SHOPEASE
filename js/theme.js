
const themeToggle = document.getElementById("themeToggle");
const body = document.body;


function applyTheme() {

    // Get saved theme from LocalStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    }

    else {
        body.classList.remove("dark-mode");
        themeToggle.textContent = "🌙";
    }

}



themeToggle.addEventListener("click", function () {

    // Toggle dark mode class
    body.classList.toggle("dark-mode");


    // Check current theme
    const isDarkMode = body.classList.contains("dark-mode");

    if (isDarkMode) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    }

    else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }

});


applyTheme();
