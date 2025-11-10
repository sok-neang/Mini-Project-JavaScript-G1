document.querySelector('.logout').addEventListener('click', function(event) {
    event.preventDefault();

    if (!confirm("Are you sure you want to log out?")) {
        return;
    }

    fetch("http://blogs.csm.linkpc.net/api/v1/auth/logout", {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${myToken}`
        }
    })
    .then(res => res.json())
    .then(data => {
        console.log("Logged out:", data);
        localStorage.clear();
        window.location.href = "../pages/auth-login&register.html";
    })
    .catch(err => {
        console.error("Logout error:", err);
        alert("Failed to log out!");
    });
});