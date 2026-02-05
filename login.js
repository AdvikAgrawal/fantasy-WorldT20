document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const loginData = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    try {
        const res = await fetch("", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(loginData)
        });

        if (res.ok) {
            // If backend returns a token or userId, store it
            const data = await res.json();
            localStorage.setItem("authToken", data.token);
            localStorage.setItem("userId", data.userId);

            // Redirect to your team builder or dashboard
            window.location.href = "teambuilder.html";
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