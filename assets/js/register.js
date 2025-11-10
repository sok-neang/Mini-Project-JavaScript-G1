function Register_User(event) {
    event.preventDefault();

    let v_firstName = document.getElementById('validate-fisrtName');
    let v_lastName = document.getElementById('validate-fisrtName');
    let v_email = document.getElementById('validate-Email');
    let v_pass = document.getElementById('validate-Password');
    let v_Cpass = document.getElementById('validate-conPassword');

    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;
    let email = document.getElementById('signupEmail').value;
    let password = document.getElementById('signupPassword').value;
    let con_password = document.getElementById('confirmPassword').value;

    let email_Pattern = /^[\w-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;     
    let pass_Pattern = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

    if (!firstName){
        v_firstName.innerHTML = "First Name is required!";
        return;
    }
    if (!lastName){
        v_lastName.innerHTML = "Last Name is required!";
        return;
    }
    if (!email_Pattern.test(email)){
        v_email.innerHTML = "Invalid email format!";
        return;
    } 
        
    if (!password){
        v_pass.innerHTML = "Password is required!";
        return;
    }  
    if (!pass_Pattern.test(password)){
        v_pass.innerHTML = "Invalid password format!";
        return;
    }  
    if (password !== con_password){
        v_Cpass.innerHTML = "Passwords do not match!";
        return;
    }  

    let data = {
        firstName: firstName,             
        lastName: lastName,             
        email: email,             
        password: password,             
        confirmPassword: con_password         
    };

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
}
