
function validateForm(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let phone = document.getElementById("phoneNum").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let place = document.getElementById("place").value;
    let comments = document.getElementById("comments").value;

    if (
        name === "" ||
        email === "" ||
        password === "" ||
        phone === "" ||
        gender === null ||
        place === "" ||
        comments === ""
    ) {
        alert("Please fill out all fields.");
        return false;
    }
    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return false;
    }
    alert(
        "Thank you for submitting the form!\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Gender: " + gender.value + "\n" +
        "Destination: " + place + "\n" +
        "Comments: " + comments
    );

    return true;
}
