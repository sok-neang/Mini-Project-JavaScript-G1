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

  const toastEl = document.getElementById("liveToast");
  const toastBody = document.getElementById("toastBody");
  const toastIcon = document.querySelector(".toast-icon");

  let data = {
    firstName: firstName,
    lastName: lastName,
    email: email,
  };

  fetch(`http://blogs.csm.linkpc.net/api/v1/profile`, {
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
        toastIcon.style.backgroundColor = "#28a745";
        toastBody.innerHTML = "Update profile successfully";
        if (toastEl) new bootstrap.Toast(toastEl).show();
        getProfile();
      } else {
        toastIcon.style.backgroundColor = "#dc3545";
        toastBody.innerHTML = data.message;
        if (toastEl) new bootstrap.Toast(toastEl).show();
        getProfile();
      }
    });
}
