
function showEmptyMessage(tableId, columns, message) {
    var table = document.getElementById(tableId);

    if (table != null) {
        table.innerHTML = '<tr><td colspan="' + columns + '">' + message + '</td></tr>';
    }
}

function validateDayBooking() {
    var date = document.getElementById("bookingDate").value;
    var area = document.getElementById("bookingArea").value.trim();
    var pickup = document.getElementById("bookingPickup").value.trim();

    if (date == "") {
        alert("Please select a booking date.");
        return false;
    }

    var selectedDate = new Date(date + "T00:00:00");
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate <= today) {
        alert("Please select a date at least one day from today.");
        return false;
    }

    if (area == "") {
        alert("Please enter your preferred area.");
        return false;
    }

    if (pickup == "") {
        alert("Please enter the pickup address.");
        return false;
    }

    alert("Booking form is valid. The request is not saved yet. PHP database connection will be added later.");
    return false;
}

function clearBookingForm() {
    document.getElementById("dayBookingForm").reset();
    document.getElementById("bookingId").value = "";
}

function validateComplaint() {
    var rickshaw = document.getElementById("complaintRickshaw").value.trim();
    var rider = document.getElementById("complaintRider").value.trim();
    var details = document.getElementById("complaintDetails").value.trim();

    if (rickshaw == "" || rider == "" || details == "") {
        alert("Please fill in the Rickshaw Number, Rider Name and Complaint Details.");
        return false;
    }

    alert("Complaint form is valid. The complaint is not saved yet. PHP database connection will be added later.");
    return false;
}

function clearComplaintForm() {
    document.getElementById("complaintForm").reset();
    document.getElementById("complaintId").value = "";
}

function validateDonation() {
    var amount = Number(document.getElementById("donationAmount").value);

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a donation amount greater than zero.");
        return false;
    }

    alert("Donation form is valid. No payment was taken and no data was saved.");
    return false;
}

function validateCustomerProfile() {
    var name = document.getElementById("profileName").value.trim();
    var phone = document.getElementById("profilePhone").value.trim();
    var email = document.getElementById("profileEmail").value.trim();

    if (name == "") {
        alert("Please enter your name.");
        return false;
    }

    if (phone.length != 11 || isNaN(phone) || phone.substring(0, 2) != "01") {
        alert("Enter a valid 11-digit phone number.");
        return false;
    }

    if (email == "" || email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Please enter a valid email address.");
        return false;
    }

    alert("Profile information is valid. Changes are not saved yet.");
    return false;
}

function searchAvailability() {
    var area = document.getElementById("areaSearch").value.trim();

    if (area == "") {
        alert("Please enter an area name.");
        return;
    }

    showEmptyMessage("availabilityTable", 6, "No Rickshaw records are available yet. They will appear after PHP database connection.");
}

function showAllRickshaws() {
    showEmptyMessage("availabilityTable", 6, "No Rickshaw records are available yet. They will appear after PHP database connection.");
}

function calculateFare() {
    var distance = Number(document.getElementById("distanceKm").value);
    var result = document.getElementById("fareResult");

    if (isNaN(distance) || distance <= 0) {
        result.innerHTML = "Please enter a valid distance.";
        return;
    }

    result.innerHTML = "Fare information will be available after the PHP database is connected.";
}

document.addEventListener("DOMContentLoaded", function () {
    showEmptyMessage("availabilityTable", 6, "No Rickshaw records available yet.");
    showEmptyMessage("customerBookings", 6, "No booking requests available yet.");
    showEmptyMessage("customerComplaints", 6, "No complaints available yet.");
    showEmptyMessage("customerDonations", 3, "No donation records available yet.");
    showEmptyMessage("customerFares", 3, "Fare details will appear after PHP database connection.");
});
