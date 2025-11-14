<<<<<<< HEAD
// Category Management JavaScript

document.addEventListener('DOMContentLoaded', function () {
    let currentEditRow = null;

    // Sidebar Dropdown Toggle
    const myArticlesDropdown = document.getElementById('myArticlesDropdown');
    if (myArticlesDropdown) {
        myArticlesDropdown.addEventListener('click', function (e) {
            e.preventDefault();
            const parentLi = this.closest('.menu-item-dropdown');
            parentLi.classList.toggle('open');
        });
    }

    // Create Category
    const saveCategoryBtn = document.getElementById('saveCategoryBtn');
    const createCategoryForm = document.getElementById('createCategoryForm');
    const categoryNameInput = document.getElementById('categoryName');
    const createCategoryModal = document.getElementById('createCategoryModal');

    if (saveCategoryBtn) {
        saveCategoryBtn.addEventListener('click', function () {
            const categoryName = categoryNameInput.value.trim();

            if (!categoryName) {
                showToast('Error', 'Please enter a category name', 'error');
                return;
            }

            // Create new table row
            const tableBody = document.getElementById('categoryTableBody');
            const newRow = document.createElement('tr');
            newRow.setAttribute('data-category', categoryName);
            newRow.innerHTML = `
                <td class="fw-medium">${categoryName}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-outline-primary edit-category-btn" title="Edit" data-name="${categoryName}">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger delete-category-btn" title="Delete">
=======
let base_url = "http://blogs.csm.linkpc.net/api/v1";
let categoryName = document.getElementById("categoryName");
let editCategoryName = document.getElementById("editCategoryName");
let category_tableBody = document.getElementById("categoryTableBody");
let saveCategoryBtn = document.getElementById("saveCategoryBtn");
let ShowError = document.getElementById("ShowError");
let createCategoryForm = document.getElementById("createCategoryForm");
let cancelCategoryBtn = document.getElementById("cancelCategoryBtn");
const loading = document.getElementById("loadingOverlay");

// ----->  Add New Category <-----
let token = localStorage.getItem("token");

// ----->  get all categories <-----
function getAllCategory() {
  loading.style.display = "flex";
  fetch(
    base_url + "/categories?_page=1&_per_page=100&sortBy=createdAt&sortDir=DESC"
  )
    .then((res) => res.json())
    .then((data) => {
      let category = data.data.items;
      category.forEach((el) => {
        category_tableBody.innerHTML += `<tr data-category="${el.name}">
                <td class="fw-medium">${el.name}</td>
                <td>
                    <div class="action-buttons">
                        <button data-bs-target="#editCategoryModal" data-bs-toggle="modal"
                            class="btn btn-sm btn-outline-primary edit-category-btn"
                            title="Edit" data-name="${el.name}" onclick="editCategory(${el.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button
                            data-bs-toggle="modal" data-bs-target="#deleteCategoryModal"
                            class="btn btn-sm btn-outline-danger delete-category-btn"
                            title="Delete" onclick="deleteCategory(${el.id})">
>>>>>>> origin/main
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
<<<<<<< HEAD
            `;

            tableBody.insertBefore(newRow, tableBody.firstChild);

            // Reset form and close modal
            createCategoryForm.reset();
            const modal = bootstrap.Modal.getInstance(createCategoryModal);
            modal.hide();

            // Show success message
            showToast('Success', 'Category created successfully!', 'success');

            // Update pagination
            updatePagination();

            // Reattach event listeners
            attachEventListeners();
        });
    }

    // Edit Category
    const updateCategoryBtn = document.getElementById('updateCategoryBtn');
    const editCategoryNameInput = document.getElementById('editCategoryName');
    const editCategoryModal = document.getElementById('editCategoryModal');

    if (updateCategoryBtn) {
        updateCategoryBtn.addEventListener('click', function () {
            const newCategoryName = editCategoryNameInput.value.trim();

            if (!newCategoryName) {
                showToast('Error', 'Please enter a category name', 'error');
                return;
            }

            if (currentEditRow) {
                // Update the row
                const nameCell = currentEditRow.querySelector('td:first-child');
                nameCell.textContent = newCategoryName;
                currentEditRow.setAttribute('data-category', newCategoryName);

                // Update edit button data attribute
                const editBtn = currentEditRow.querySelector('.edit-category-btn');
                editBtn.setAttribute('data-name', newCategoryName);

                // Close modal
                const modal = bootstrap.Modal.getInstance(editCategoryModal);
                modal.hide();

                // Show success message
                showToast('Success', 'Category updated successfully!', 'success');

                currentEditRow = null;
            }
        });
    }

    // Function to attach event listeners
    function attachEventListeners() {
        // Edit buttons
        const editButtons = document.querySelectorAll('.edit-category-btn');
        editButtons.forEach(button => {
            button.addEventListener('click', function () {
                const categoryName = this.getAttribute('data-name');
                currentEditRow = this.closest('tr');

                // Set the input value
                editCategoryNameInput.value = categoryName;

                // Show modal
                const modal = new bootstrap.Modal(editCategoryModal);
                modal.show();
            });
        });

        // Delete buttons
        const deleteButtons = document.querySelectorAll('.delete-category-btn');
        deleteButtons.forEach(button => {
            button.addEventListener('click', function () {
                if (confirm('Are you sure you want to delete this category?')) {
                    const row = this.closest('tr');
                    const categoryName = row.querySelector('td:first-child').textContent;

                    row.remove();
                    showToast('Success', `Category "${categoryName}" deleted successfully`, 'success');

                    // Update pagination
                    updatePagination();
                }
            });
        });
    }

    // Initial attachment of event listeners
    attachEventListeners();

    // Search functionality
    const categorySearch = document.getElementById('categorySearch');
    if (categorySearch) {
        categorySearch.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();
            const tableRows = document.querySelectorAll('.category-table tbody tr');
            let visibleCount = 0;

            tableRows.forEach(row => {
                const categoryName = row.querySelector('td:first-child').textContent.toLowerCase();

                if (categoryName.includes(searchTerm)) {
                    row.style.display = '';
                    visibleCount++;
                } else {
                    row.style.display = 'none';
                }
            });

            // Update pagination with search results
            updatePagination(visibleCount);
        });
    }

    // Update pagination info
    function updatePagination(visibleCount = null) {
        const tableRows = document.querySelectorAll('.category-table tbody tr');
        const totalEntries = visibleCount !== null ? visibleCount : tableRows.length;
        const displayedEntries = visibleCount !== null ? visibleCount : Math.min(10, tableRows.length);

        const paginationElement = document.getElementById('categoryPagination');
        if (paginationElement) {
            paginationElement.textContent = `Showing 1 to ${displayedEntries} of ${totalEntries} entries`;
        }
    }
});

// Toast notification function
=======
            </tr>`;
      });
      loading.style.display = "none";
    });
}
getAllCategory();

// ----->
saveCategoryBtn.addEventListener("click", function () {
  fetch(base_url + "/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: categoryName.value,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("data ", data["message"]);
      if (data["result"] === false) {
        console.log(data["result"]);
        ShowError.innerHTML = `<span style="color: red ;">${data["message"]}</span>`;
      } else {
        categoryName.value = "";
        ShowError.innerHTML = "";
        showToast("Category", data["message"]);
      }
      getAllCategory();
    });
});
cancelCategoryBtn.addEventListener("click", function () {
  ShowError.innerHTML = " ";
  categoryName.value = "";
});

// ----->  Update Category <-----
let category_id;
let newCategory;
function editCategory(id) {
  loading.style.display = "flex";
  fetch(base_url + `/categories/${id}`)
    .then((res) => res.json())
    .then((data) => {
      let name = data.data.name;
      editCategoryName.value = `${name}`;
      category_id = id;
    });
    loading.style.display = "none";
  // remove style from bntDelete cuz it's have error when we click btn close in modal
  document.getElementById("btnClose").onclick = () => {
    document.getElementById("editCategoryModal").removeAttribute("style");
  };
}
document
  .getElementById("updateCategoryBtn")
  .addEventListener("click", function () {
    loading.style.display = "flex";
    fetch(base_url + `/categories/${category_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: editCategoryName.value,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        document.getElementById("editCategoryModal").classList.add("d-none");
        document.getElementById("editCategoryModal").classList.remove("show");
        getAllCategory();
      });
      loading.style.display = "none";
  });

// -----> Delete Category <-----
// let myModal = new bootstrap.Modal(document.getElementById('deleteCategoryModal'));
function deleteCategory(id) {
  // myModal.show();
  document
    .getElementById("deleteCategoryBtn")
    .addEventListener("click", function () {
      fetch(base_url + `/categories/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          showToast("Category", data.message);
          getAllCategory();
        });
    });

  // remove style from bntDelete cuz it's have error when we click btn close in modal
  document.getElementById("btnClose").onclick = () => {
    document.getElementById("deleteCategoryModal").removeAttribute("style");
  };
}
<<<<<<< HEAD


// -----> Toast notification function <-----
>>>>>>> origin/main
function showToast(title, message, type = 'success') {
    const toastContainer = document.querySelector('.custom-toast-container') || createToastContainer();

    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;

    const iconClass = type === 'success' ? 'toast-success' : 'toast-fail';

    toast.innerHTML = `
        <div class="toast-icon ${iconClass}"></div>
        <div class="flex-grow-1">
            <div>
                <span class="toast-title">${title}</span>
                <span class="toast-time">just now</span>
            </div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    toastContainer.appendChild(toast);

<<<<<<< HEAD
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Auto remove after 5 seconds
=======
    // -----> Trigger animation <-----
    setTimeout(() => toast.classList.add('show'), 10);

    // -----> Auto remove after 5 seconds <-----
>>>>>>> origin/main
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 5000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'custom-toast-container';
    document.body.appendChild(container);
    return container;
<<<<<<< HEAD
}
=======
}
>>>>>>> origin/main
=======
>>>>>>> origin/main
