
const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
let email = document.getElementById('loginEmail');
let password = document.getElementById('loginPassword');
let toast_icon = document.getElementsByClassName('toast-icon');
function Login_Form(event) {
    event.preventDefault();
    loadingOverlay.style.display = "flex";

    let current_time = new Date();
    let time = current_time.getSeconds();

    let data = {
        email: email.value,
        password: password.value
    };

    fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(data => {
                toastBody.innerHTML = data.message;
                showTime.innerHTML = time + " sec";
                // toast_icon.innerHTML.classList.add('toast-success');
                localStorage.setItem('token',data.data.token);
                location.href = 'home.html';
                
                document.getElementById("loginForm").reset();
        })
        .catch(err =>{
            toastBody.innerHTML = err.message;
            document.getElementById("loginForm").reset();
        })
        .finally(() =>{
            loadingOverlay.style.display = "none";
        })
}


