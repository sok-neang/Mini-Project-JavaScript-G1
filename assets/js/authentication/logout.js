document.querySelector('.logout').addEventListener('click', function(event) {
    event.preventDefault();

    const logoutModal = new bootstrap.Modal(document.getElementById('logoutModal'));
    logoutModal.show();
});

document.getElementById('confirmLogoutBtn').addEventListener('click', function() {
    const logoutModal = bootstrap.Modal.getInstance(document.getElementById('logoutModal'));
    logoutModal.hide();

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
<<<<<<< HEAD
        window.location.href = "../pages/auth-login&register.html";
=======
        location.href = "../index.html";
>>>>>>> origin/main
    })
    .catch(err => {
        console.error("Logout error:", err);
        alert("Failed to log out!");
    });
});