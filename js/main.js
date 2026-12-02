const darkModeButton = document.querySelector('#darkModeButton');

darkModeButton.addEventListener('click', () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    darkModeButton.textContent = goDark ? "Light Mode" : "Dark Mode";
    darkModeButton.setAttribute("aria-pressed", goDark);

});