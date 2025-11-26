document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent reload

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("message");

    // Example simple login
    let correctUser = "admin";
    let correctPass = "1234";

    if (user === correctUser && pass === correctPass) {
        msg.style.color = "green";
        msg.textContent = "Login Successful!";
    } else {
        msg.style.color = "red";
        msg.textContent = "Incorrect username or password.";
    }
});
