//---------- Form Update Profile-------
function EditProfile(event) {
  event.preventDefault();
  let firstName = document.getElementById("firstName").value;
  let lastName = document.getElementById("lastName").value;
  let email = document.getElementById("email").value;

  let validateFirstName = document.getElementById("validate-firstName");
  let validateLastName = document.getElementById("validate-lastName");
  let validateEmail = document.getElementById("validate-email");

  validateFirstName.innerHTML = "";
  validateLastName.innerHTML = "";
  validateEmail.innerHTML = "";
  let validInput = true;

  if (!firstName) {
    validateFirstName.innerHTML = "Please input First Name!";
    validInput = false;
  }

  if (!lastName) {
    validateLastName.innerHTML = "Please input Last Name!";
    validInput = false;
  }

  if (!email) {
    validateEmail.innerHTML = "Please input Email!";
    validInput = false;
  }

  if (!validInput) {
    return;
  }

  let data = {
    firstName: firstName,
    lastName: lastName,
    email: email,
  };
  loading.style.display = "flex";
  fetch(`${BASE_URL}/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
    body: JSON.stringify(data),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.result == true) {
        showToast('Success', 'Update profile successfully', 'success');
        loading.style.display = "flex";
        getProfile();
      } else {
        showToast('Error', data.message, 'error');
        getProfile();
      }
    });
}
