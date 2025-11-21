const loading = document.getElementById("loadingOverlay");

// Fetch categories (Promise style)
function getAllCateg() {
  const select = document.getElementById("articleCategory");
  if (!select) return;
  fetch(
    `${BASE_URL}/categories?_page=1&_per_page=100&sortBy=createdAt&sortDir=DESC`,
    {
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + myToken,
        "Content-Type": "application/json",
      },
    }
  )
    .then((res) => res.json())
    .then((data) => {
      const items = data && data.data && data.data.items ? data.data.items : [];
      items.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.innerHTML = item.name;
        select.appendChild(opt);
      });
    })
    .catch((err) => console.error("Error fetching categories:", err));
}

// Wait for page to load
window.onload = function () {
  // Initialize Quill Editor if container exists
  const editorContainer = document.getElementById("editor-container");
  if (editorContainer) {
    quill = new Quill("#editor-container", {
      theme: "snow",
      modules: {
        toolbar: [
          [{ font: [] }],
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ color: [] }, { background: [] }],
          [{ script: "sub" }, { script: "super" }],
          ["blockquote", "code-block"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
          [{ align: [] }],
          ["link", "image", "video"],
          ["clean"],
        ],
      },
      placeholder: "Write content here...",
    });

    // Sync Quill content to hidden textarea
    quill.on("text-change", function () {
      const content = quill.root.innerHTML;
      document.getElementById("articleContent").value = content;
    });
  }

  // -----> Sidebar dropdown
  const dropdown = document.getElementById("myArticlesDropdown");
  if (dropdown) {
    dropdown.onclick = (e) => {
      e.preventDefault();
      dropdown.closest(".menu-item-dropdown").classList.toggle("open");
    };
  }

  // -----> POST new article to API <-----
  let form = document.querySelector(".create-article-form");
  if (form) {
    form.onsubmit = function (e) {
      e.preventDefault();
      let title = document.getElementById("articleTitle").value.trim();
      let categoryRaw = document.getElementById("articleCategory").value;
      let categoryId = categoryRaw ? Number(categoryRaw) : null;

      // Get content from Quill editor
      let content = quill
        ? quill.root.innerHTML.trim()
        : document.getElementById("articleContent").value.trim();
      let image = document.getElementById("articleThumbnail").files[0];

      // -----> Start validate on input <-----
      let validInput = true;
      // -----> clear error
      document.getElementById("errorTitle").innerText = '';
      document.getElementById("errorCatagory").innerText = '';
      document.getElementById('errorContent').innerText = '';
      if (!title) {
        document.getElementById("errorTitle").innerText = "Please Input Title!";
        validInput = false;
      }
      if (!categoryRaw) {
        document.getElementById("errorCatagory").innerText =
          "Please Select Categoory!";
        validInput = false;
      }
      // -----> Check if content is empty (removing HTML tags)
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = content;
      const textContent = tempDiv.textContent || tempDiv.innerText || "";

      if (textContent.trim().length <= 1) {
        document.getElementById('errorContent').innerText = 'Please Input Content!';
        validInput = false;
      }
      if (!validInput) {
        showToast('Error', 'Invalid Input!!!!.', 'error');
        return
      }

      // -----> end validate on input <-----
      loading.style.display = "flex";

      // -----> Post acrtile fetch <-----
      fetch(`${BASE_URL}/articles`, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + myToken,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ title, content, categoryId }),
      })
        .then((res) => res.json())
        .then(function (created) {
          var articleId = created.data.id;
          // If image is uploaded, send it; otherwise skip
          if (image) {
            var formData = new FormData();
            formData.append("thumbnail", image);
            return fetch(BASE_URL + "/articles/" + articleId + "/thumbnail", {
              method: "POST",
              headers: { Authorization: "Bearer " + myToken },
              body: formData,
            }).then((res) => res.json());
          } else {
            // No image uploaded, return success
            return Promise.resolve({ success: true });
          }
        })
        .then((thumbnailResponse) => {
          loading.style.display = "none";
          showToast('Success', 'Created New Article Successfully!', 'success');
          form.reset();
          if (quill) quill.setContents([]);
          if (previewContainer) previewContainer.classList.add("d-none");
          // Delay redirect to show toast
          setTimeout(() => {
            window.location.href = "all-articles.html";
          }, 1500);
        })
        .catch((err) => {
          loading.style.display = "none";
          let msg = "Failed to publish article";
          if (err) {
            if (typeof err === "string") msg = err;
            else if (err.message) msg = err.message;
            else if (err.errors) msg = Object.values(err.errors).join(", ");
          }
          showToast('Error', msg, 'error');
        });
    };
  }

  // Load categories
  getAllCateg();
};

// Image upload preview and removal functionality
const thumbnailInput = document.getElementById("articleThumbnail");
const fileUploadWrapper = document.querySelector(".file-upload-wrapper");
const previewContainer = document.getElementById("thumbnailPreviewContainer");
const previewImage = document.getElementById("previewImage");
const removeImageBtn = document.getElementById("removeImageBtn");

// Handle image selection
thumbnailInput.addEventListener("change", function (e) {
  const file = e.target.files[0];

  if (file) {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = function (event) {
      previewImage.src = event.target.result;

      // Hide upload area and show preview
      fileUploadWrapper.style.display = "none";
      previewContainer.classList.remove("d-none");
    };
    reader.readAsDataURL(file);
  }
});

// Handle image removal
removeImageBtn.addEventListener("click", function () {
  // Clear the file input
  thumbnailInput.value = "";

  // Clear preview image
  previewImage.src = "";

  // Show upload area and hide preview
  fileUploadWrapper.style.display = "block";
  previewContainer.classList.add("d-none");
});
