document.getElementById("medicineForm").addEventListener("submit", function(e) {
    e.preventDefault();


    let name = document.getElementById("name").value;
    let expiry = document.getElementById("expiry").value;
    let quantity = document.getElementById("quantity").value;
    let type = document.getElementById("type").value;


    let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    medicines.push({ name, expiry, quantity, type });
    localStorage.setItem("medicines", JSON.stringify(medicines));


    alert("Medicine added successfully!");
    document.getElementById("medicineForm").reset();
});