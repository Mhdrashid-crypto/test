async function login() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {

        const response = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        console.log("API Response:", data);

        if (data.accessToken) {
            localStorage.setItem("token",
                 data.accessToken);
            console.log("Stored Token:", data.accessToken);
            alert("Login success");
        } else {
            alert("Login failed: " + data.message);
        }

    } catch (error) {
        console.log("Error:", error);
    }
}