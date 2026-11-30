// Customer signup form validation.

function validateSignup() {
    var name = document.getElementById("fullname").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var terms = document.getElementById("terms").checked;
    var errorBox = document.getElementById("error");

    errorBox.innerHTML = "";

    if (name == "") {
        errorBox.innerHTML = "Please enter your full name.";
        return false;
    }

    if (email == "" || email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        errorBox.innerHTML = "Please enter a valid email address.";
        return false;
    }

    if (phone.length != 11 || isNaN(phone) || phone.substring(0, 2) != "01") {
        errorBox.innerHTML = "Phone number must be a valid 11-digit Bangladeshi number.";
        return false;
    }

    if (terms == false) {
        errorBox.innerHTML = "Please agree to the Terms and Conditions.";
        return false;
    }

    alert("Signup information is valid.");
    return true;
}

// Admin Login Form Validation
function validateAdminLogin() {


    var email = document.getElementById("adminEmail").value;
    var password = document.getElementById("adminPassword").value;

    var errorBox = document.getElementById("error");
    errorBox.innerHTML = "";

    if (email == "" || email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        errorBox.innerHTML = "Please enter a valid email address.";
        return false;
    }


    if (password == "") {
        errorBox.innerHTML = "Please enter your password.";
        return false;
    }

    alert("Welcome "+ email);

    return true;
}

// Customer and Employee Login Validation
function validateLogin(emailId, passwordId, errorId, page) {

    var email = document.getElementById(emailId).value;
    var password = document.getElementById(passwordId).value;


    var errorBox = document.getElementById(errorId);
    errorBox.innerHTML = "";

   
   if (email == "" || email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        errorBox.innerHTML = "Please enter a valid email address.";
        return false;
    }


    if (password == "") {
        errorBox.innerHTML = "Please enter your password.";
        return false;
    }

    alert("Information is valid.");

    window.location.href = page;

    return true;
}