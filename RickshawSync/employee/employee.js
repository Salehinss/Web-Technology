
function validateRickshawRegistration() {
    var number = document.getElementById("rickNo").value.trim();
    var name = document.getElementById("riderName").value.trim();
    var nid = document.getElementById("riderNid").value.trim();
    var phone = document.getElementById("riderPhn").value.trim();
    var area = document.getElementById("riderArea").value.trim();
    var station = document.getElementById("station").value;

   
    var errorBox = document.getElementById("error");
    errorBox.innerHTML = "";

    if (number == "" || name == "" || nid == "" || phone == "" || area == "") {
        errorBox.innerHTML = "Please complete all Rickshaw and rider information.";
        return false;
    }

    if (nid.length != 13 && nid.length != 17) {
        errorBox.innerHTML = "NID number must contain 13 or 17 digits.";
        return false;
    }

    if (isNaN(nid)) {
        errorBox.innerHTML = "NID number must contain digits only.";
        return false;
    }

    if (phone.length != 11 || isNaN(phone) || phone.substring(0, 2) != "01") {
        errorBox.innerHTML = "Enter a valid 11-digit phone number.";
        return false;
    }

    if (station == "") {
        errorBox.innerHTML = "Charging station options must be filled.";
        return false;
    }
    errorBox.className = "success";
    errorBox.innerHTML = "Rickshaw registration form is valid.";
    return false;
}


function validateEmployeeRequest() {
    var name = document.getElementById("requestName").value.trim();
    var email = document.getElementById("requestEmail").value.trim();
    var phone = document.getElementById("requestPhone").value.trim();
    var reason = document.getElementById("requestReason").value.trim();

    var errorBox = document.getElementById("error");
    errorBox.innerHTML = "";

    if (name == "" || email == "" || phone == "" || reason == "") {
        errorBox.innerHTML = "Please complete all employee request fields.";
        return false;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        errorBox.innerHTML = "Please enter a valid email address.";
        return false;
    }

    if (phone.length != 11 || isNaN(phone) || phone.substring(0, 2) != "01") {
        errorBox.innerHTML = "Enter a valid 11-digit phone number.";
        return false;
    }
    errorBox.className = "success";
    errorBox.innerHTML = "Employee request form is valid.";
    return false;
}

   

function validateAreaStationChange() {

    var number = document.getElementById("assignRickshawNo").value.trim();
    var area = document.getElementById("assignArea").value.trim();
    var station = document.getElementById("stationSelect").value;

    var errorBox = document.getElementById("error");

    errorBox.innerHTML = "";
    errorBox.className = "error";

    if (number == "") {
        errorBox.innerHTML = "Please enter Rickshaw Number.";
        return false;
    }

    if (area == "") {
        errorBox.innerHTML = "Please enter New Area.";
        return false;
    }

    if (station == "") {
        errorBox.innerHTML = "Please select a charging station.";
        return false;
    }

    errorBox.className = "success";
    errorBox.innerHTML = "Area and station information is valid.";

    return false;
}




function searchStationRickshaws() {
    var station = document.getElementById("stationSearch").value.trim().toLowerCase();

    var errorBox = document.getElementById("error");
    errorBox.innerHTML = "";

    if (station == "") {
        errorBox.innerHTML = "Please enter a charging station name.";
        return;
    }

    var table = document.getElementById("stationRickshaws");
    var rows = table.getElementsByTagName("tr");
    var found = false;

    for (var i = 0; i < rows.length; i++) {

        var stationName = rows[i].cells[3].textContent.toLowerCase();

        if (stationName.indexOf(station) != -1) {
            rows[i].style.display = "";
            found = true;
        } else {
            rows[i].style.display = "none";
        }
    }
    
    if (found == false) {
        errorBox.innerHTML = "No Rickshaw found for this station.";
    }
}
function showStationRickshaws() {

    var table = document.getElementById("stationRickshaws");
    var rows = table.getElementsByTagName("tr");

    var errorBox = document.getElementById("error");
    errorBox.innerHTML = "";

    document.getElementById("stationSearch").value = "";

    for (var i = 0; i < rows.length; i++) {
        rows[i].style.display = "";
    }
}

function validateEmployeeProfile() {
    var name = document.getElementById("Empname").value.trim();
    var phone = document.getElementById("Empno").value.trim();
    var email = document.getElementById("Empemail").value.trim();

    var errorBox = document.getElementById("error");
    errorBox.innerHTML = "";

    if (name == "" || phone == "" || email == "") {
        errorBox.innerHTML = "Please complete all profile fields.";
        return false;
    }

    if (phone.length != 11 || isNaN(phone) || phone.substring(0, 2) != "01") {
        errorBox.innerHTML = "Enter a valid 11-digit phone number.";
        return false;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        errorBox.innerHTML = "Please enter a valid email address.";
        return false;
    }

    errorBox.className = "success";
    errorBox.innerHTML = "Profile information is valid.";
    return false;
}

   
function validateAreaStationChange() {
    var number = document.getElementById("assignRickshawNo").value.trim();
    var area = document.getElementById("assignArea").value.trim();
    var station = document.getElementById("stationSelect").value;

    var errorBox = document.getElementById("error");
    errorBox.innerHTML = "";
    errorBox.className = "error";

    if (number == "" || area == "") {
        errorBox.innerHTML = "Please enter the Rickshaw Number and new area.";
        return false;
    }

    if (station == "") {
        errorBox.innerHTML = "Please select a charging station.";
        return false;
    }

    errorBox.className = "success";
    errorBox.innerHTML = "Area and station information is valid.";
    return false;
}





