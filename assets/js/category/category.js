let categoryName = document.getElementById("categoryName");
let editCategoryName = document.getElementById("editCategoryName");
let category_tableBody = document.getElementById("categoryTableBody");
let saveCategoryBtn = document.getElementById("saveCategoryBtn");
let ShowError = document.getElementById("ShowError");
let createCategoryForm = document.getElementById("createCategoryForm");
let cancelCategoryBtn = document.getElementById("cancelCategoryBtn");
const loading = document.getElementById("loadingOverlay");

let pageCateg = 1;

// ----->  get all categories <-----
function getAllCategory() {
  loading.style.display = "flex";
  fetch(
     `${BASE_URL}/categories?_page=${pageCateg}&_per_page=10&sortBy=createdAt&sortDir=DESC`
  )
    .then((res) => res.json())
    .then((data) => {
      loading.style.display = "none";
      let category = data.data.items;
      
      category.forEach((el) => {
        category_tableBody.innerHTML += `<tr data-category="${el.name}" id="row-${el.id}">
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
    });
}
// -----> see more category <-----
function moreCateg(){
  // alert()
  pageCateg += 1;
  console.log(pageCateg)
  getAllCategory();
}
getAllCategory();

// ----->
saveCategoryBtn.addEventListener("click", function () {
  loading.style.display = "flex";
  fetch(BASE_URL + "/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
    body: JSON.stringify({
      name: categoryName.value,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data)
      if (data["result"] === false) {
        ShowError.innerHTML = `<span style="color: red ;">${data["message"]} Please input new!</span>`;
      } else {
        categoryName.value = "";
        ShowError.innerHTML = "";

        // -----> to hide modal
        const modal = bootstrap.Modal.getInstance(
          document.getElementById("createCategoryModal")
        );
        modal.hide();

        showToast(data.message);
        getAllCategory();
      }
      loading.style.display = "none";
    });
});
cancelCategoryBtn.addEventListener("click", function () {
  ShowError.innerHTML = " ";
  categoryName.value = "";
});

// -----> Update Category <-----
let category_id;
let newCategory;
function editCategory(id) {
  fetch(BASE_URL + `/categories/${id}`)
    .then((res) => res.json())
    .then((data) => {
      let name = data.data.name;
      editCategoryName.value = `${name}`;
      category_id = id;
    });
}
document
  .getElementById("updateCategoryBtn")
  .addEventListener("click", function () {
    loading.style.display = "flex";
    fetch(BASE_URL + `/categories/${category_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${myToken}`,
      },
      body: JSON.stringify({
        name: editCategoryName.value,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        category_tableBody.innerHTML = "";
        getAllCategory();
      });
    loading.style.display = "none";
  });

// -----> Delete Category <-----
// let myModal = new bootstrap.Modal(document.getElementById('deleteCategoryModal'));
function deleteCategory(id) {
  document
    .getElementById("deleteCategoryBtn")
    .addEventListener("click", function () {
      fetch(BASE_URL + `/categories/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${myToken}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          showToast(data.message);
          document.getElementById(`row-${id}`).remove;
          category_tableBody.innerHTML = "";
          getAllCategory();
        });
    });
}

// Sidebar Dropdown Toggle
const myArticlesDropdown = document.getElementById("myArticlesDropdown");
if (myArticlesDropdown) {
  myArticlesDropdown.addEventListener("click", function (e) {
    e.preventDefault();
    const parentLi = this.closest(".menu-item-dropdown");
    parentLi.classList.toggle("open");
  });
}

// Search functionality
const categorySearch = document.getElementById("categorySearch");
if (categorySearch) {
  categorySearch.addEventListener("input", function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const tableRows = document.querySelectorAll(".category-table tbody tr");
    let visibleCount = 0;

    tableRows.forEach((row) => {
      const categoryName = row
        .querySelector("td:first-child")
        .textContent.toLowerCase();

      if (categoryName.includes(searchTerm)) {
        row.style.display = "";
        visibleCount++;
      } else {
        row.style.display = "none";
      }
    });
  });
}
