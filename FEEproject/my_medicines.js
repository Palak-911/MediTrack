document.addEventListener("DOMContentLoaded", function () {
    let medicines = JSON.parse(localStorage.getItem("medicines")) || [];


    let tableBody = document.querySelector("#medicineTable tbody");
    tableBody.innerHTML = "";


    if (medicines.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="3">No medicines found</td></tr>`;
        return;
    }


    medicines.forEach(med => {
        let row = document.createElement("tr");


        row.innerHTML = `
            <td>${med.name}</td>
            <td>${med.quantity}</td>
            <td>${med.expiry}</td>
        `;
        tableBody.appendChild(row);
    });
});