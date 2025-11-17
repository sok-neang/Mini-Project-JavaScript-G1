const myToken = localStorage.getItem('token');
const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';

// -----> Profile Info in home page <-----
let imgs = document.querySelectorAll('.profile');
let adnim_name = document.querySelectorAll('.name');

function getProfile(){
        fetch(`http://blogs.csm.linkpc.net/api/v1/auth/profile`, {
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
})
}

getProfile();