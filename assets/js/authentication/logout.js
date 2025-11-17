const logoutModal = new bootstrap.Modal(document.getElementById('logoutModal'));

function logout(event){
    event.preventDefault();
    logoutModal.show();
}

function cancel(event){
    event.preventDefault();
    document.activeElement.blur();
    logoutModal.hide();
}

function confirm_logout(event){
    event.preventDefault();
    document.activeElement.blur();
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
        location.href = "../index.html";
    })
    .catch(err => {
        console.error("Logout error:", err);
        alert("Failed to log out!");
    });
}