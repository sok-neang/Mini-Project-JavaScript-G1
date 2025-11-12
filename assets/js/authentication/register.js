function Register_User(event) {
    event.preventDefault();

<<<<<<< HEAD
    let result = document.getElementById('result');
    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;
    let email = document.getElementById('signupEmail').value;
    let password = document.getElementById('signupPassword').value;
    let con_password = document.getElementById('confirmPassword').value;

    let email_Pattern = /^[\w-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;     
    let pass_Pattern = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

    if (!firstName) return result.innerHTML = "First Name is required!";
    if (!lastName) return result.innerHTML = "Last Name is required!";
    if (!email_Pattern.test(email)) return result.innerHTML = "Invalid email format!";
    if (!password) return result.innerHTML = "Password is required!";
    if (!pass_Pattern.test(password)) return result.innerHTML = "Invalid password format!";
    if (password !== con_password) return result.innerHTML = "Passwords do not match!";

    let data = {
        firstName: firstName,             
        lastName: lastName,             
        email: email,             
        password: password,             
        confirmPassword: con_password         
    };

    const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
=======
    const v_firstName = document.getElementById('validate-firstName');
    const v_lastName = document.getElementById('validate-lastName');
    const v_email = document.getElementById('validate-Email');
    const v_pass = document.getElementById('validate-Password');
    const v_Cpass = document.getElementById('validate-conPassword');

    const firstName = (document.getElementById('firstName') || {}).value || '';
    const lastName = (document.getElementById('lastName') || {}).value || '';
    const email = (document.getElementById('signupEmail') || {}).value || '';
    const password = (document.getElementById('signupPassword') || {}).value || '';
    const con_password = (document.getElementById('confirmPassword') || {}).value || '';

    const email_Pattern = /^[\w-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const pass_Pattern = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

    // Clear previous messages
    if (v_firstName) v_firstName.innerText = '';
    if (v_lastName) v_lastName.innerText = '';
    if (v_email) v_email.innerText = '';
    if (v_pass) v_pass.innerText = '';
    if (v_Cpass) v_Cpass.innerText = '';

    const resultEl = document.getElementById('result');
    if (resultEl) resultEl.textContent = '';

    // Validate required fields
    let hasError = false;

    if (!firstName.trim()) {
        if (v_firstName) v_firstName.innerText = 'First Name is required.';
        hasError = true;
    }

    if (!lastName.trim()) {
        if (v_lastName) v_lastName.innerText = 'Last Name is required.';
        hasError = true;
    }

    if (!email.trim()) {
        if (v_email) v_email.innerText = 'Email is required.';
        hasError = true;
    } else if (!email_Pattern.test(email)) {
        if (v_email) v_email.innerText = 'Invalid email format.';
        hasError = true;
    }

    if (!password) {
        if (v_pass) v_pass.innerText = 'Password is required.';
        hasError = true;
    } else if (!pass_Pattern.test(password)) {
        if (v_pass) 
            v_pass.innerText = 'Password must be 6+ chars, include 1 uppercase and 1 number.';
        hasError = true;
    }

    if (!con_password) {
        if (v_Cpass) v_Cpass.innerText = 'Please confirm password.';
        hasError = true;
    } else if (password !== con_password) {
        if (v_Cpass) v_Cpass.innerText = 'Passwords do not match.';
        hasError = true;
    }

    if (hasError) return;

    // Prepare data
    const data = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password: password,
        confirmPassword: con_password
    };

    const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';

    // Show loading
    const loading = document.getElementById('loadingOverlay');
    if (loading) loading.style.display = 'flex';

    // Send request
    const toastEl = document.getElementById('liveToast');
    const toastBody = document.getElementById('toastBody');
    const toastTitleEl = document.querySelector('#liveToast .toast-title');
    const showTimeEl = document.getElementById('show_time');
    const form = document.getElementById('signupForm');
>>>>>>> origin/main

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
<<<<<<< HEAD
        if (data.result === 'success') {
            alert(data.message);
            card.classList.add('flipped');
        } else {
            alert(data.message);
        }
        document.getElementById("singupForm").reset();
    })
    .catch(err => {
        alert('Unsuccessful Registration: ' + err.message);
    });
=======
        const now = new Date();
        const time = now.getSeconds();
        if (toastTitleEl) toastTitleEl.textContent = 'Register';
        if (toastBody) toastBody.textContent = data.message || (data.data && data.data.message) || (data.result === 'success' ? 'Registration successful' : 'Registration response');
        if (showTimeEl) showTimeEl.textContent = time + ' sec';
        
        // Set icon color to green for success
        if (data && (data.result === 'success' || data.status === 'success')) {
            const toastIcon = document.querySelector('.toast-icon');
            if (toastIcon) {
                toastIcon.style.backgroundColor = '#28a745';
            }
            try { 
                document.getElementById('card').classList.add('flipped'); 
            } catch (e) {}
            if (form) form.reset();
        } else {
            // Set icon color to red for error/failure
            const toastIcon = document.querySelector('.toast-icon');
            if (toastIcon) {
                toastIcon.style.backgroundColor = '#dc3545';
            }
        }
        
        if (toastEl) bootstrap.Toast.getOrCreateInstance(toastEl).show();
    })
    .catch(err => {
        const now = new Date();
        const time = now.getSeconds();
        if (toastTitleEl) toastTitleEl.textContent = 'Register';
        if (toastBody) toastBody.textContent = err.message || 'Unsuccessful Registration';
        if (showTimeEl) showTimeEl.textContent = time + ' sec';
        // Set icon color to red for error
        const toastIcon = document.querySelector('.toast-icon');
        if (toastIcon) {
            toastIcon.style.backgroundColor = '#dc3545';
        }
        if (toastEl) bootstrap.Toast.getOrCreateInstance(toastEl).show();
    })
    .finally(() =>{
        loadingOverlay.style.display = "none";
    })
>>>>>>> origin/main
}
