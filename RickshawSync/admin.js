// Admin pages: dashboard
function adminDashboardRequests() {

    var table = document.getElementById("adminDashboardRequests");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}

 function adminDashboardBookings() {

    var table = document.getElementById("adminDashboardBookings");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
} 

// Admin pages: records
function validateAdminCustomer() {

    var name = document.getElementById("adminCustomerName");
    var email = document.getElementById("adminCustomerEmail");
    var phone = document.getElementById("adminCustomerPhone");

    name.setCustomValidity("");
    email.setCustomValidity("");
    phone.setCustomValidity("");

    if (name.value.trim() == "") {
        name.setCustomValidity("Name is required.");
        name.reportValidity();
        return false;
    }

    if (email.value.trim() == "" || email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1) {
        email.setCustomValidity("Please enter a valid email address.");
        email.reportValidity();
        return false;
    }

    if (phone.value.length != 11 || isNaN(phone.value) || phone.value.substring(0, 2) != "01") {
        phone.setCustomValidity("Enter a valid 11-digit phone number.");
        phone.reportValidity();
        return false;
    }

    alert("Customer information is validated.");
    return true;
}

function validateAdminEmployee() {

    var name = document.getElementById("adminEmployeeName");
    var email = document.getElementById("adminEmployeeEmail");
    var phone = document.getElementById("adminEmployeePhone");
    var role = document.getElementById("adminEmployeeRole");

    name.setCustomValidity("");
    email.setCustomValidity("");
    phone.setCustomValidity("");
    role.setCustomValidity("");

    if (name.value.trim() == "") {
        name.setCustomValidity("Name is required.");
        name.reportValidity();
        return false;
    }

    if (email.value.trim() == "" || email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1) {
        email.setCustomValidity("Please enter a valid email address.");
        email.reportValidity();
        return false;
    }

    if (phone.value.length != 11 || isNaN(phone.value) || phone.value.substring(0, 2) != "01") {
        phone.setCustomValidity("Enter a valid 11-digit phone number.");
        phone.reportValidity();
        return false;
    }

    if (role.value == "") {
        role.setCustomValidity("Please select an employee role.");
        role.reportValidity();
        return false;
    }

    alert("Employee information is validated.");
    return true;
}

function validateAdminRickshaw() {

    var number = document.getElementById("adminRickshawNo");
    var name = document.getElementById("adminRiderName");
    var nid = document.getElementById("adminRiderNid");
    var phone = document.getElementById("adminRiderPhone");
    var area = document.getElementById("adminRiderArea");
    var station = document.getElementById("adminRickshawStation");

    number.setCustomValidity("");
    name.setCustomValidity("");
    nid.setCustomValidity("");
    phone.setCustomValidity("");
    area.setCustomValidity("");
    station.setCustomValidity("");

    if (number.value.trim() == "") {
        number.setCustomValidity("Rickshaw number is required.");
        number.reportValidity();
        return false;
    }

    if (name.value.trim() == "") {
        name.setCustomValidity("Rider name is required.");
        name.reportValidity();
        return false;
    }

    if (nid.value.trim() == "") {
        nid.setCustomValidity("NID number is required.");
        nid.reportValidity();
        return false;
    }

    if (nid.value.length != 10 && nid.value.length != 13 && nid.value.length != 17) {
        nid.setCustomValidity("NID must contain 10, 13 or 17 digits.");
        nid.reportValidity();
        return false;
    }

    if (isNaN(nid.value)) {
        nid.setCustomValidity("NID must contain digits only.");
        nid.reportValidity();
        return false;
    }

    if (phone.value.length != 11 || isNaN(phone.value) || phone.value.substring(0, 2) != "01") {
        phone.setCustomValidity("Enter a valid 11-digit phone number.");
        phone.reportValidity();
        return false;
    }

    if (area.value.trim() == "") {
        area.setCustomValidity("Area is required.");
        area.reportValidity();
        return false;
    }

    if (station.value == "") {
        station.setCustomValidity("Please select a charging station.");
        station.reportValidity();
        return false;
    }

    alert("Rickshaw information is validated.");
    return true;
}

function adminCustomers() {

    var table = document.getElementById("adminCustomers");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}

function adminEmployees() {

    var table = document.getElementById("adminEmployees");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}

function adminRequests() {

    var table = document.getElementById("adminRequests");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}

function adminRickshaws() {

    var table = document.getElementById("adminRickshaws");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}


// Admin pages: fares

function validateFareForm() {

    var from = document.getElementById("fareFrom");
    var to = document.getElementById("fareTo");
    var rate = document.getElementById("fareRate");
    from.setCustomValidity("");
    to.setCustomValidity("");
    rate.setCustomValidity("");

    if (from.value < 0) {
        from.setCustomValidity("Enter a valid starting distance.");
        from.reportValidity();
        return false;
    }
    if (to.value <= 0 || Number(to.value) < Number(from.value)) {
        to.setCustomValidity("Ending distance must be greater than starting distance.");
        to.reportValidity();
        return false;
    }
    if (rate.value <= 9) {
        rate.setCustomValidity("Enter a valid fare rate.");
        rate.reportValidity();
        return false;
    }

    alert("Fare information is validated.");
    return true;
}

function adminFares() {

    var table = document.getElementById("adminFares");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}

// Admin pages: charging station

function validateChargingStation() {

    var name = document.getElementById("stationName");
    var area = document.getElementById("stationArea");
    var address = document.getElementById("stationAddress");

    name.setCustomValidity("");
    area.setCustomValidity("");
    address.setCustomValidity("");

    if (name.value.trim() == "") {
        name.setCustomValidity("Station name is required.");
        name.reportValidity();
        return false;
    }

    if (area.value.trim() == "") {
        area.setCustomValidity("Area is required.");
        area.reportValidity();
        return false;
    }

    if (address.value.trim() == "") {
        address.setCustomValidity("Address is required.");
        address.reportValidity();
        return false;
    }

    alert("Charging station information is validated.");
    return true;
}

function adminStations() {

    var table = document.getElementById("adminStations");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}

// Admin pages: complaints

var selectedRow;

function editComplaint(row) {

    selectedRow = row;

    document.getElementById("inputDate").value = row.cells[0].innerText;
    document.getElementById("inputName1").value = row.cells[1].innerText;
    document.getElementById("inputRoom").value = row.cells[2].innerText;
    document.getElementById("inputName2").value = row.cells[3].innerText;
    document.getElementById("inputIssue").value = row.cells[4].innerText;
    document.getElementById("inputStatus").value = row.cells[5].innerText.trim();

}


function updateComplaint() {

    var date = document.getElementById("inputDate");
    var name = document.getElementById("inputName1");
    var room = document.getElementById("inputRoom");
    var rider = document.getElementById("inputName2");
    var issue = document.getElementById("inputIssue");
    var status = document.getElementById("inputStatus");

    status.setCustomValidity("");

    if (selectedRow == null) {
        status.setCustomValidity("Please double click a complaint row first.");
        status.reportValidity();
        return false;
    }

    if (date.value == "" || name.value == "" ||
        room.value == "" || rider.value == "" || issue.value == "") {

        status.setCustomValidity("Complaint information is incomplete.");
        status.reportValidity();
        return false;
    }

    alert("Complaint updated successfully.");
    selectedRow = null;

    return true;
}
// Admin pages: accounts

function validateAdminAccount() {

    var name = document.getElementById("newAdminName");
    var email = document.getElementById("newAdminEmail");
    var role = document.getElementById("newAdminRole");

    name.setCustomValidity("");
    email.setCustomValidity("");
    role.setCustomValidity("");

    if (name.value.trim() == "") {
        name.setCustomValidity("Name is required.");
        name.reportValidity();
        return false;
    }

    if (email.value.trim() == "") {
        email.setCustomValidity("Email is required.");
        email.reportValidity();
        return false;
    }

    if (email.validity.typeMismatch) {
        email.setCustomValidity("Please enter a valid email address.");
        email.reportValidity();
        return false;
    }

    if (role.value == "") {
        role.setCustomValidity("Please select an admin role.");
        role.reportValidity();
        return false;
    }

    alert("Admin information is validated.");
    return true;
}

function adminAccounts() {

    var table = document.getElementById("adminAccounts");

    if (table != null && table.rows.length == 0) {

        var columns = table.parentElement.rows[0].cells.length;

        table.innerHTML = '<tr><td colspan="' + columns + '">No records available yet.</td></tr>';

    }
}

