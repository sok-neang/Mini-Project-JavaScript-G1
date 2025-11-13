//---------- Form Update Profile-------
function EditProfile(event) {
    event.preventDefault();
    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;
    let email = document.getElementById('email').value;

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
            alert("Successfuly")
        })
}