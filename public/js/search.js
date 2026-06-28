document.addEventListener("DOMContentLoaded", () => {

    // Find the first search input on the page
    const searchInput = document.querySelector('input[type="search"]');

    // Find the first table on the page
    const table = document.querySelector("table");

    if (!searchInput || !table) return;

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();
        const rows = table.querySelectorAll("tbody tr");

        rows.forEach(row => {

            const text = row.textContent.toLowerCase();

            if (text.indexOf(value) > -1) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

});