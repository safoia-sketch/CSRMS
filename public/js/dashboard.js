 // Function to update the date
    function updateDate() {
        const now = new Date();
        const day = now.getDate().toString().padStart(2, '0');
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const year = now.getFullYear();
        const date = `${day}/${month}/${year}`;
        document.getElementById('Date').textContent = date;
    }

    // Initial call to display the date immediately
    updateDate();