if (localStorage.getItem('token')) {
    getProfile();
} else {
    location.href = 'login.html';
}

function uploadAvatar() {
    let avatar = document.getElementById('avatar').files[0];

    let formData = new FormData();
    formData.append('avatar', avatar);
    loading.style.display = "flex";
    fetch('http://blogs.csm.linkpc.net/api/v1/profile/avatar', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: (formData)
    })
        .then(res => res.json())
        .then(data => {
            showToast("Success", "Avatar uploaded successfully", "success");
            loading.style.display = "none";
            getProfile();
        })
}