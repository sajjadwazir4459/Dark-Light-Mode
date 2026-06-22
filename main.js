let isDarkMode = false;

function changeTheme() {

    isDarkMode = !isDarkMode;

    document.body.style.backgroundColor = isDarkMode ? "black" : "white";
    document.body.style.color = isDarkMode ? "white" : "black";

    console.log(isDarkMode ? "Dark Theme Enabled" : "Light Theme Enabled");
}