<<<<<<< HEAD
<<<<<<< HEAD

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
                showTime.innerHTML = time + " sec";
                console.log(data.result);
                // toast_icon.innerHTML.classList.add('toast-success');
                localStorage.setItem('token',data.data.token);
                if(data.result){
                    location.href = '../index.html';
                }
                else {
=======
const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';
=======
const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
>>>>>>> origin/main

function Login_Form(event) {
  event.preventDefault();

  const emailInput = () => document.getElementById("loginEmail");
  const passwordInput = () => document.getElementById("loginPassword");

  const loading = document.getElementById("loadingOverlay");
  const v_email = document.getElementById("validate-loginEmail");
  const v_pass = document.getElementById("validate-loginPassword");
  const toastEl = document.getElementById("liveToast");
  const toastBody = document.getElementById("toastBody");
  const toastIcon = document.querySelector(".toast-icon");
  const show_time = document.getElementById("show_time");

  // clear previous
  if (v_email) v_email.innerText = "";
  if (v_pass) v_pass.innerText = "";
  if (toastBody) toastBody.innerText = "";

  const emailVal = (emailInput() || {}).value ? emailInput().value.trim() : "";
  const passVal = (passwordInput() || {}).value || "";
  const emailPattern = /^[\w-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  let hasError = false;
  if (!emailVal) {
    if (v_email) v_email.innerText = "Email is required.";
    hasError = true;
  } else if (!emailPattern.test(emailVal)) {
    if (v_email) v_email.innerText = "Invalid email format.";
    hasError = true;
  }

  if (!passVal) {
    if (v_pass) v_pass.innerText = "Password is required.";
    hasError = true;
  }

  if (hasError) return;

  if (loading) loading.style.display = "flex";

  const now = new Date();
  const time = now.getSeconds();

  const data = {
    email: emailVal,
    password: passVal,
  };

  fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
  .then(res => res.json())
  .then(data => {
          
          show_time.innerHTML = time + " sec";

<<<<<<< HEAD
                if(data.result){
                    localStorage.setItem('token',data.data.token);
                    toastIcon.style.backgroundColor = '#28a745';
                    if (toastEl) new bootstrap.Toast(toastEl).show();
                        location.href = '../index.html';
                    }
                else {
                    toastIcon.style.backgroundColor = '#dc3545';
>>>>>>> origin/main
                    toastBody.innerHTML = data.message;
                }
                document.getElementById("loginForm").reset();
        })
        .catch(err =>{
            toastBody.innerHTML = err.message;
<<<<<<< HEAD
=======
            if (toastIcon) {
                toastIcon.style.backgroundColor = '#dc3545';
            }
            if (toastEl) new bootstrap.Toast(toastEl).show();
>>>>>>> origin/main
            document.getElementById("loginForm").reset();
        })
        .finally(() =>{
            loadingOverlay.style.display = "none";
        })
=======
          if(data.result){
              localStorage.setItem('token',data.data.token);
              toastIcon.style.backgroundColor = '#28a745';
              toastBody.innerHTML = data.message;
              if (toastEl) new bootstrap.Toast(toastEl).show();
              location.href = '/pages/home.html';
          }
          else {
              toastIcon.style.backgroundColor = '#dc3545';
              toastBody.innerHTML = data.message;
          }
          document.getElementById("loginForm").reset();
  })
  .catch(err =>{
      toastBody.innerHTML = err.message;
      if (toastIcon) {
          toastIcon.style.backgroundColor = '#dc3545';
      }
      if (toastEl) new bootstrap.Toast(toastEl).show();
      document.getElementById("loginForm").reset();
  })
  .finally(() =>{
      loadingOverlay.style.display = "none";
  })
>>>>>>> origin/main
}
<<<<<<< HEAD


=======
>>>>>>> origin/main
