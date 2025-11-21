
function delete_avatar(event) {
    event.preventDefault();
    if (!myToken) {
        alert('No authentication token found. Please log in.');
        return;
    }

    const headerAvatar = document.getElementById('profile');
    const pageAvatar = document.querySelector('img.profile');

    fetch(`http://blogs.csm.linkpc.net/api/v1/profile/avatar`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${myToken}`
        }
    })
        .then(res => res.json())
        .then(data => {
            if (data.result === true) {
                showToast("Success", "Avatar deleted successfully", "success");
                getProfile();
            } else {
                showToast("Error", data.message || 'Failed to delete avatar', "error");
            }
        });
}