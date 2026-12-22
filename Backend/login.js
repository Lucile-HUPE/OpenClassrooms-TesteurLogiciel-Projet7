const form = document.querySelector("form");
let errorMsg = document.querySelector(".error-msg");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = {
        email: event.target.querySelector("[name=email]").value.trim(),
        password: event.target.querySelector("[name=password]").value.trim()
    };

    sendData(formData);
});

async function sendData(data) {
    console.log(data);

    try {
        const response = await fetch("http://localhost:5678/api/users/login", {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(data),
        });
        const responseContent = await response.json();
        console.log(responseContent);
        if (response.ok)
        {
            window.localStorage.setItem("token", responseContent.token);
            window.location.href = "index.html";
        }
        else
        {
            errorMsg.classList.remove("disabled");
        }
    } catch (error) {
        console.error(error);
    }
}