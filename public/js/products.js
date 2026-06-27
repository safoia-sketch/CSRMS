 window.onload = function () {
    showSection('default'); // default page
}
    
    function showSection(sectionId) {

    // hide all sections
    let sections = document.querySelectorAll('.section');
    sections.forEach(sec => {
        sec.style.display = "none";
    });

    // show selected section
    document.getElementById(sectionId).style.display = "block";

}

 // Deleting a row from the table
    function deleteRow(button) {
        let row = button.parentNode.parentNode;
        row.parentNode.removeChild(row);
    }