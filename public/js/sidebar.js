const menuButton = document.getElementById("menu-button");
const sidebar = document.getElementById("sidebar");
const pageContent = document.querySelector(".page-content");

if (menuButton && sidebar) {
    menuButton.addEventListener("click", function () {
        sidebar.classList.toggle("closed");

        if (pageContent) {
            pageContent.classList.toggle("full");
        }
    });
}