
document.getElementById("checkBtn").addEventListener("click", function() {

    let studentName = document.getElementById("studentName").value;
    let password = document.getElementById("passwordInput").value;

    let resultMessage = document.getElementById("resultMessage");

    if (studentName === "" || password === "") {
        resultMessage.innerHTML = "Please enter both your name and a password.";
        resultMessage.style.color = "red";
    }

    else if (password.length < 8) {
        resultMessage.innerHTML = "Weak Password: Use at least 8 characters.";
        resultMessage.style.color = "orange";
    }

    else {
        resultMessage.innerHTML = "Strong Password! Good job, " + studentName + ".";
        resultMessage.style.color = "green";
    }

});
