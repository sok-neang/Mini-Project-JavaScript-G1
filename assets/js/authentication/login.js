const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';
function Login_Form(event) {
  event.preventDefault();
  //take value from input
  const email = document.getElementById("loginEmail");
  const password = document.getElementById("loginPassword");
  //loading
  const loading = document.getElementById("loadingOverlay");
  //element show required
  const v_email = document.getElementById("validate-loginEmail");
  const v_pass = document.getElementById("validate-loginPassword");
  //toast
  const toastEl = document.getElementById("liveToast");
  const toastBody = document.getElementById("toastBody");
  const toastIcon = document.querySelector(".toast-icon");
  const show_time = document.getElementById("show_time");
  //show time to fetch in toast
  const now = new Date();
  const time = now.getSeconds();
  //make sure value correct from user input
  const emailVal = email.value ? email.value.trim() : "";
  const passVal = password.value || "";
  //pattern validation
  const emailPattern = /^[\w-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passPattern =  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?{}[\]~]).+$/;

  let isError = false;

  if (!emailVal) {
    v_email.innerText = "Email is required.";
    isError = true;
  } 
  else if (!emailPattern.test(emailVal)) {
    v_email.innerText = "Invalid email format.";
    isError = true;
  }

  if (!passVal) {
    v_pass.innerText = "Password is required.";
    isError = true;
  }
  else if (!passPattern.test(passVal)) {
    v_pass.innerText = "Invalid password format.";
    isError = true;
  }
//if input incorrect, it will return to back
  if (isError){
    toastEl.classList.remove('show');
    toastEl.classList.add('hide');
    return;
  } 
  loading.style.display = "flex";

//data fomart send to API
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
          loading.style.display = "none";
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
              if (toastEl) new bootstrap.Toast(toastEl).show();
          }
          document.getElementById("loginForm").reset();
  })
  
}
