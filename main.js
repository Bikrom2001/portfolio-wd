document.getElementById("year").innerHTML = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("formMsg");

    if (name === "" || email === "" || subject === "" || message === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill in all fields.";
        return;
    }

    msg.style.color = "green";
    msg.innerText = "Message sent successfully!";

    this.reset();
});

