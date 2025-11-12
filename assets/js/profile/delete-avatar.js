
function delete_avatar(event) {
    event.preventDefault();

    const myToken = localStorage.getItem('token');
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
            if (data && (data.result === true || data.status === 'success' || data.message)) {
                if (headerAvatar) headerAvatar.src = data.avatar;
                if (pageAvatar) pageAvatar.src = data.avatar;
                getProfile();
                alert('Avatar deleted successfully');
            } else {
                console.error('Delete failed', data);
                alert('Failed to delete avatar');
            }
        })
        .catch(err => {
            console.error('Delete error:', err);
            alert('Error deleting avatar: ' + err.message);
        });
    }