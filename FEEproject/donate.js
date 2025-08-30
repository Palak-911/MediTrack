document.addEventListener("DOMContentLoaded", function () {
    let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    let tableBody = document.querySelector("#donateTable tbody");


    // Threshold (in days) for marking as expiring soon
    const EXPIRY_THRESHOLD = 30;


    // Utility: calculate remaining days until expiry
    function daysUntilExpiry(expiry) {
        const today = new Date();
        const expiryDate = new Date(expiry);
        const msInDay = 1000 * 60 * 60 * 24;


        today.setHours(0,0,0,0);
        expiryDate.setHours(0,0,0,0);


        return Math.round((expiryDate - today) / msInDay);
    }


    // If no medicines to donate
    if (medicines.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4">No medicines available for donation</td></tr>`;
        return;
    }


    // Populate table with medicines
    medicines.forEach((med, index) => {
        let daysLeft = daysUntilExpiry(med.expiry);
        let row = document.createElement("tr");


        // Mark expiring soon
        if (daysLeft >= 0 && daysLeft <= EXPIRY_THRESHOLD) {
            row.classList.add("expiring-soon");
        }


        row.innerHTML = `
            <td><input type="checkbox" name="donate" value="${index}"></td>
            <td>${med.name}</td>
            <td>${med.quantity}</td>
            <td>${med.expiry} ${daysLeft >= 0 && daysLeft <= EXPIRY_THRESHOLD ? 
                `(<span style="color:#c62828">${daysLeft} days left</span>)` : ''}</td>
        `;
        tableBody.appendChild(row);
    });


    // Handle donation form submit
    document.getElementById("donateForm").addEventListener("submit", function (e) {
        e.preventDefault();


        let selected = [...document.querySelectorAll('input[name="donate"]:checked')]
            .map(cb => parseInt(cb.value));
        let donationCenter = document.getElementById("donationCenter").value;


        if (selected.length === 0) {
            alert("Please select at least one medicine to donate.");
            return;
        }


        if (!donationCenter) {
            alert("Please choose a donation center.");
            return;
        }


        // Get existing donated stock from storage
        let donatedMedicines = JSON.parse(localStorage.getItem("donatedMedicines")) || [];


        // Extract medicines user has chosen to donate
        let medicinesToDonate = medicines.filter((_, index) => selected.includes(index));


        // Add selected medicines to donated stock
        donatedMedicines.push(...medicinesToDonate);
        localStorage.setItem("donatedMedicines", JSON.stringify(donatedMedicines));


        // Remove these from personal medicines
        medicines = medicines.filter((_, index) => !selected.includes(index));
        localStorage.setItem("medicines", JSON.stringify(medicines));


        alert(`Donation successful! Selected medicines have been donated to ${donationCenter}. They are now available for receivers.`);
        location.reload();
    });
});