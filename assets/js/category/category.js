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
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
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



// Sidebar Dropdown Toggle
const myArticlesDropdown = document.getElementById('myArticlesDropdown');
if (myArticlesDropdown) {
    myArticlesDropdown.addEventListener('click', function (e) {
        e.preventDefault();
        const parentLi = this.closest('.menu-item-dropdown');
        parentLi.classList.toggle('open');
    });
}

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


