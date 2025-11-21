const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
let myToken = localStorage.getItem("token");
const loading = document.getElementById("loadingOverlay");

let articleTitle = document.getElementById("articleTitle");
let articleContent = document.getElementById("articleContent");
let articleCategory = document.getElementById("articleCategory");
let checkGateg = document.getElementById("checkGateg");
let imgArtShow = document.getElementById("imgArt");
let inImgArt = document.getElementById("articleImage");
let alertInput = document.getElementById("alertInput");

let idArt = localStorage.getItem("idArt");

// -----> get for validat input
let titleError = document.getElementById("titleError");
let categError = document.getElementById("categError");
let contentError = document.getElementById("contentError");

// -----> get image to show and post image to api
function getImage() {
  let file = inImgArt.files[0];
  if (file) {
    imgArtShow.src = URL.createObjectURL(file);

    // -----> Validate Image Size
    let maxFile = 1.9 * 1024 * 1024;
    document.getElementById("errorImage").innerText = "";
    if (file.size > maxFile) {
      document.getElementById("errorImage").innerText =
        "PNG, JPG or WEBP (max. 2MB)";
      showToast('Error', 'Upload Image Failed!', 'error');
      return;
    }

    let formData = new FormData();
    formData.append("thumbnail", file);
    loading.style.display = "flex";
    fetch(`${BASE_URL}/articles/${idArt}/thumbnail`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${myToken}`,
      },
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.result) {
          showToast('Success', 'Uploaded image successfully!', 'success');
        } else {
          showToast('Error', 'Uploaded image failed!', 'error');
        }
        loading.style.display = "none";
      });
  }
}

// Trigger file input when clicking on image or button
function triggerFileInput() {
  document.getElementById("articleImage").click();
}

// Enhanced getImage function with preview
const originalGetImage = window.getImage;

window.getImage = function () {
  const file = document.getElementById("articleImage").files[0];
  const imgElement = document.getElementById("imgArt");

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      imgElement.src = e.target.result;
    };
    reader.readAsDataURL(file);

    // Call original function if it exists
    if (originalGetImage && typeof originalGetImage === "function") {
      originalGetImage();
    }
  }
};

function getArt() {
  loading.style.display = "flex";
  fetch(`${BASE_URL}/articles/${idArt}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
  })
    .then((res) => res.json())
    .then((artID) => {
      fetch(
        `${BASE_URL}/categories?_page=1&_per_page=100&sortBy=createdAt&sortDir=DESC`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${myToken}`,
          },
        }
      )
        .then((res) => res.json())
        .then((dataCateg) => {
          // -----> store to short syntax
          let itemsCateg = dataCateg.data.items;
          if (artID.data.category == null) {
            articleCategory.options[0].text = "Please select category";
            articleCategory.options[0].value = "";
            itemsCateg.forEach((element) => {
              articleCategory.innerHTML += `
            <option value="${element.id}">${element.name}</option>
        `;
            });
          } else {
            articleCategory.options[0].text = artID.data.category.name;
            articleCategory.options[0].value = artID.data.category.id;

            // -----> filter fin differrent id catagory
            const filDiffCateg = itemsCateg.filter(
              (itemsCateg) => itemsCateg.id != artID.data.category.id
            );
            filDiffCateg.forEach((element) => {
              articleCategory.innerHTML += `
            <option value="${element.id}">${element.name}</option>
        `;
            });
          }
        });
      loading.style.display = "none";
      articleTitle.value = artID.data.title;
      articleContent.value = artID.data.content;
      imgArtShow.src = artID.data.thumbnail;
    });
}

// -----> update Article <-----
function updateArt(event) {
  event.preventDefault();

  // -----> start check validation input <-----
  let valid = true;
  // Clear errors
  titleError.innerText = "";
  categError.innerText = "";
  contentError.innerText = "";

  // Validate Title
  if (articleTitle.value.trim() === "") {
    titleError.innerText = "Please Input Title.";
    valid = false;
  }

  // Validate Category
  if (articleCategory.value === "") {
    categError.innerText = "Please Select Category.";
    valid = false;
  }

  // Validate Quill Content
  if (quill.getText().trim().length <= 1) {
    contentError.innerText = "Please Input Content.";
    valid = false;
  } else {
    if (quill.getText().trim().length <= 11) {
      contentError.innerText = "Content Must be Greater than 10 letters.";
      valid = false;
    }
  }
  if (!valid) return;
  // -----> end check validation input <-----

  loading.style.display = "flex";

  let datas = {
    title: articleTitle.value,
    content: articleContent.value,
    categoryId: Number(articleCategory.value),
  };
  fetch(`${BASE_URL}/articles/${idArt}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
    body: JSON.stringify(datas),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.result) {
        showToast(data.message);
        loading.style.display = "none";
        window.location.href = "all-articles.html";
      } else {
        showToast(data.message);
      }
    })
    .catch((err) => {
      loading.style.display = "none";
      showToast('Error', 'Failed to update article', 'error');
    });
}

function triggerFileInput() {
  document.getElementById("articleImage").click();
}

// -----> start quill block <-----
let quill;
window.addEventListener("DOMContentLoaded", function () {
  quill = new Quill("#editor-container", {
    theme: "snow",
    modules: {
      toolbar: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ["bold", "italic", "underline", "strike"],
        ["blockquote", "code-block"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ script: "sub" }, { script: "super" }],
        [{ indent: "-1" }, { indent: "+1" }],
        [{ color: [] }, { background: [] }],
        [{ align: [] }],
        ["link", "image"],
        ["clean"],
      ],
    },
    placeholder: "Write your article content here...",
  });

  // Load existing content into Quill when available
  const checkForContent = setInterval(function () {
    const textareaContent = document.getElementById("articleContent").value;
    if (textareaContent && textareaContent.trim() !== "") {
      quill.root.innerHTML = textareaContent;
      clearInterval(checkForContent);
    }
  }, 100);

  // Stop checking after 5 seconds
  setTimeout(function () {
    clearInterval(checkForContent);
  }, 5000);
});

// Sync Quill content with hidden textarea
window.syncQuillContent = function () {
  if (quill) {
    const content = quill.root.innerHTML;
    document.getElementById("articleContent").value = content;
  }
};

// Override form submit to sync Quill content
const originalUpdateArt = window.updateArt;
window.updateArt = function (event) {
  event.preventDefault();
  syncQuillContent();
  if (originalUpdateArt) {
    originalUpdateArt(event);
  }
};

// Delete Thumbnail Function
function deleteThumbnail() {
  if (
    !confirm(
      "Are you sure you want to delete the thumbnail? This action cannot be undone."
    )
  ) {
    return;
  }

  loading.style.display = "flex";

  fetch(`${BASE_URL}/articles/${idArt}/thumbnail`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${myToken}`,
    },
  })
    .then((res) => res.json())
    .then((data) => {
      loading.style.display = "none";
      showToast('Success', 'Thumbnail deleted successfully!', 'success');
      console.log(data);
      // // Set default placeholder image
      const imgElement = document.getElementById("imgArt");
      imgElement.src = data.data.thumbnail;
    })
    .catch((err) => {
      loading.style.display = "none";
      showToast('Error', 'Failed to delete thumbnail', 'error');
      console.error("Delete error:", err);
    });
}

// Trigger file input when clicking on image or button
function triggerFileInput() {
  document.getElementById("articleImage").click();
}

// -----> end quill block <-----
// -----> start call all function <-----
getArt();
