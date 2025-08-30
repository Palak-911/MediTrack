// reset.js
function resetAllData() {
    localStorage.removeItem('medicines');
    localStorage.removeItem('donatedMedicines');
    localStorage.removeItem('medicineRequests');
    alert('All data has been reset successfully!');
    window.location.reload();
}

function confirmReset() {
    if (confirm('⚠️ WARNING! This will permanently delete all your medicine data.\nAre you sure?')) {
        resetAllData();
    }
}