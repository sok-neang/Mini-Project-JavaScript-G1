//---------- Form Update Profile-------

function EditProfile(event) {
    event.preventDefault();

    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;
    let email = document.getElementById('email').value;

    const toastEl = document.getElementById('liveToast');
    const toastBody = document.getElementById('toastBody');
    const toastIcon = document.querySelector('.toast-icon');

    let data = {
        firstName: firstName,
        lastName: lastName,
        email:email
    }

    fetch(`http://blogs.csm.linkpc.net/api/v1/profile`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${myToken}`
        },
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(data => {
            console.log(data)
            if(data.result == true){
                toastIcon.style.backgroundColor = '#28a745';
                toastBody.innerHTML = "Update successfully"
                if (toastEl) new bootstrap.Toast(toastEl).show();
                getProfile();
            }
            else{
                toastIcon.style.backgroundColor = '#dc3545';
                toastBody.innerHTML = data.message;
                if (toastEl) new bootstrap.Toast(toastEl).show();
                getProfile();
            }
        })
}