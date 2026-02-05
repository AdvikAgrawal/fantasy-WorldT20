document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.querySelector('section');
    signupForm.style.opacity = 0;

    setTimeout(() => {
        signupForm.style.transition = 'opacity 1s ease-in-out';
        signupForm.style.opacity = 1;
    }, 50);


    const signupButton = document.querySelector('button');
    signupButton.addEventListener('click', function() {
        const emailInput = document.querySelector('input[type="email"]');
        const passwordInput = document.querySelector('input[type="password"]');

        const isValid = emailInput.checkValidity() && passwordInput.checkValidity();

        if (!isValid) {
            signupForm.classList.add('shake');

            setTimeout(() => {
                signupForm.classList.remove('shake');
            }, 1000);
        }
    });

})

document.getElementById("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const user = {
        username: document.getElementById("username").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    try {
        const res = await fetch("", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });

        if (res.ok) {
            window.location.href = "login.html";
        } else {
            const errorText = await res.text();
            showError(errorText);
        }
    } catch (err) {
        showError("Unable to connect to server");
    }
});

function showError(msg) {
    const box = document.getElementById("errorBox");
    const text = document.getElementById("errorMessage");
    text.textContent = msg;
    box.style.display = "block";
}