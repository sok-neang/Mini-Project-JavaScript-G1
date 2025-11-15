function Register_User(event) {
    event.preventDefault();
    //take value from input
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('signupEmail');
    const password = document.getElementById('signupPassword');
    const con_password = document.getElementById('confirmPassword');
    //make sure value correct from user input
    const firstNameVal = firstName.value ? firstName.value.trim() : "";
    const lastNameVal = lastName.value ? lastName.value.trim() : "";
    const emailVal = email.value ? email.value.trim() : "";
    const passVal = password.value || "";
    const CpassVal = con_password.value || "";
    //element to show required
    const v_firstName = document.getElementById('validate-firstName');
    const v_lastName = document.getElementById('validate-lastName');
    const v_email = document.getElementById('validate-Email');
    const v_pass = document.getElementById('validate-Password');
    const v_Cpass = document.getElementById('validate-conPassword');
    //toast
    const toastEl = document.getElementById("liveToast");
    const toastBody = document.getElementById("toastBody");
    const toastIcon = document.querySelector(".toast-icon");
    const show_time = document.getElementById("show_time");
    //loading
    const loading = document.getElementById("loadingOverlay");
    //show time to fetch in toast
    const now = new Date();
    const time = now.getSeconds();
    //pattern validation
    const emailPattern = /^[\w-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passPattern =  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?{}[\]~]).+$/;
    // Validate required fields
    let isError = false;

    if (!firstNameVal) {
        v_firstName.innerText = 'First Name is required.';
        isError = true;
    }

    if (!lastNameVal) {
        v_lastName.innerText = 'Last Name is required.';
        isError = true;
    }

    if (!emailVal) {
        v_email.innerText = 'Email is required.';
        isError = true;
    } 
    else if (!emailPattern.test(emailVal)) {
        v_email.innerText = 'Invalid email format.';
        isError = true;
    }

    if (!passVal) {
        v_pass.innerText = 'Password is required.';
        isError = true;
    } 
    else if (!passPattern.test(passVal)) {
        v_pass.innerText = 'Password must be 6+ chars, include 1 uppercase and 1 number.';
        isError = true;
    }

    if (!CpassVal) {
        v_Cpass.innerText = 'Please confirm password.';
        isError = true;
    } 
    else if (passVal !== CpassVal) {
        v_Cpass.innerText = 'Passwords do not match.';
        isError = true;
    }

    //if input incorrect, it will return to back
    if (isError){
        toastEl.classList.remove('show');
        toastEl.classList.add('hide');
        return;
    }

    //data fomart send to API
    const data = {
        firstName: firstNameVal,
        lastName: lastNameVal,
        email: emailVal,
        password: passVal,
        confirmPassword: CpassVal
    };

    if (loading) loading.style.display = 'flex';

    const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
    fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data => {
        show_time.innerHTML = time + " sec";
        if(data.result){
            localStorage.setItem('token',data.data.token);
            toastIcon.style.backgroundColor = '#28a745';
            toastBody.innerHTML = data.message;
            if (toastEl) new bootstrap.Toast(toastEl).show();
        }
        else {
            toastIcon.style.backgroundColor = '#dc3545';
            toastBody.innerHTML = data.message;
            if (toastEl) new bootstrap.Toast(toastEl).show();
        }
    })
    loadingOverlay.style.display = "none";
    document.getElementById('card').classList.remove('flipped'); 
}
