// -----> this declare are used all file link with get-profile
const myToken = localStorage.getItem('token');
const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';

// -----> Profile Info in home page <-----
let imgs = document.querySelectorAll('.profile');
let adnim_name = document.querySelectorAll('.name');
let anim_email = document.getElementById('email');

const loading = document.getElementById("loadingOverlay");


function getProfile(){
    loading.style.display = "flex";
        fetch(`${BASE_URL}/auth/profile`, {
    method: 'GET',
    headers: {
        'Authorization': `Bearer ${myToken}`
    },
})
.then(res => res.json())
.then(data => {
    imgs.forEach(e =>{
        e.src = `${data.data.avatar}`;
    })
    adnim_name.forEach(e =>{
        e.innerHTML = `${data.data.firstName}  ${data.data.lastName}`;
    })
    anim_email.innerHTML = `${data.data.email}`;
    document.getElementById('firstName').value = data.data.firstName;
    document.getElementById('lastName').value = data.data.lastName;
    document.getElementById('email').value = data.data.email;
    loading.style.display = "none";
})
}

getProfile();
