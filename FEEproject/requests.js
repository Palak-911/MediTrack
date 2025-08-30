document.addEventListener("DOMContentLoaded", function () {
    let requests = JSON.parse(localStorage.getItem("medicineRequests")) || [];
    let tableBody = document.querySelector("#requestsTable tbody");


    if (requests.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5">No requests found</td></tr>`;
        return;
    }


    requests.forEach(req => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${req.medicine}</td>
            <td>${req.quantity}</td>
            <td>${req.expiry}</td>
            <td>${req.receiverName}</td>
            <td>${req.contactInfo}</td>
        `;
        tableBody.appendChild(row);
    });
});