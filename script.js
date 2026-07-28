function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    if(name === "" || email === "" || message === ""){

        result.innerHTML = "❌ Please fill in all required fields.";
        result.style.color = "red";
        return;

    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        result.innerHTML = "❌ Please enter a valid email address.";
        result.style.color = "red";
        return;

    }

    result.innerHTML = "✅ Form submitted successfully. Thank you, " + name + "!";
    result.style.color = "green";

}