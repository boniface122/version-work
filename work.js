document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    document.getElementById("message").innerHTML =
        "Hello " + name + "! You have successfully registered for " + course + ".";
});