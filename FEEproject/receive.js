document.addEventListener("DOMContentLoaded", function () {
    let donatedMedicines = JSON.parse(localStorage.getItem("donatedMedicines")) || [];
    let addedMedicines = JSON.parse(localStorage.getItem("medicines")) || [];

    // Filter out medicines that exist in both lists to avoid duplicates
    let availableMedicines = [...donatedMedicines];
    
    // Only add from addedMedicines if they're not already in donatedMedicines
    addedMedicines.forEach(med => {
        if (!donatedMedicines.some(dm => 
            dm.name === med.name && 
            dm.expiry === med.expiry && 
            dm.quantity === med.quantity
        )) {
            availableMedicines.push(med);
        }
    });

    let tableBody = document.querySelector("#receiveTable tbody");

    if (availableMedicines.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4">No medicines available at the moment</td></tr>`;
        return;
    }

    availableMedicines.forEach((med, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td><input type="checkbox" name="receive" value="${index}"></td>
            <td>${med.name}</td>
            <td>${med.quantity}</td>
            <td>${med.expiry}</td>
        `;
        tableBody.appendChild(row);
    });

    // Handle request form submission
    document.getElementById("receiveForm").addEventListener("submit", function (e) {
        e.preventDefault();

        let selected = [...document.querySelectorAll('input[name="receive"]:checked')]
            .map(cb => parseInt(cb.value));
        let name = document.getElementById("receiverName").value.trim();
        let contact = document.getElementById("contactInfo").value.trim();

        if (selected.length === 0) {
            alert("Please select at least one medicine to request.");
            return;
        }
        if (!name || !contact) {
            alert("Please fill in your details.");
            return;
        }

        // Get old requests
        let requests = JSON.parse(localStorage.getItem("medicineRequests")) || [];

        // Add new requests
        selected.forEach(index => {
            requests.push({
                medicine: availableMedicines[index].name,
                quantity: availableMedicines[index].quantity,
                expiry: availableMedicines[index].expiry,
                receiverName: name,
                contactInfo: contact
            });
        });

        // Save requests
        localStorage.setItem("medicineRequests", JSON.stringify(requests));

        // Remove from available stock
        selected.forEach(index => {
            const medToRemove = availableMedicines[index];
            
            // Remove from donatedMedicines if it exists there
            let donatedMedicines = JSON.parse(localStorage.getItem("donatedMedicines")) || [];
            donatedMedicines = donatedMedicines.filter(dm => 
                dm.name !== medToRemove.name || 
                dm.expiry !== medToRemove.expiry ||
                dm.quantity !== medToRemove.quantity
            );
            localStorage.setItem("donatedMedicines", JSON.stringify(donatedMedicines));
            
            // Remove from personal medicines if it exists there
            let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
            medicines = medicines.filter(m => 
                m.name !== medToRemove.name || 
                m.expiry !== medToRemove.expiry ||
                m.quantity !== medToRemove.quantity
            );
            localStorage.setItem("medicines", JSON.stringify(medicines));
        });

        alert(`Request submitted successfully! We will contact you (${name}) at ${contact} soon.`);
        location.reload();
    });
});