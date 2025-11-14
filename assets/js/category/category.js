let base_url = "http://blogs.csm.linkpc.net/api/v1";
let categoryName = document.getElementById('categoryName');
let editCategoryName = document.getElementById('editCategoryName');
let category_tableBody = document.getElementById('categoryTableBody');
let saveCategoryBtn = document.getElementById('saveCategoryBtn');
let ShowError = document.getElementById('ShowError');
let createCategoryForm = document.getElementById('createCategoryForm');
let cancelCategoryBtn = document.getElementById('cancelCategoryBtn');

// ----->  get all categories <-----
function getAllCategory() {
    fetch(base_url + '/categories?_page=1&_per_page=100&sortBy=createdAt&sortDir=DESC')
        .then(res => res.json())
        .then(data => {
            let category = data.data.items;
            category.forEach((el) => {
                category_tableBody.innerHTML +=
                    `<tr data-category="${el.name}">
                <td class="fw-medium">${el.name}</td>
                <td>
                    <div class="action-buttons">
                        <button data-bs-target="#editCategoryModal" data-bs-toggle="modal"
                            class="btn btn-sm btn-outline-primary edit-category-btn"
                            title="Edit" data-name="${el.name}" onclick="editCategory(${el.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button
                            data-bs-target="#deleteCategoryModal" data-bs-toggle="modal"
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
getAllCategory();

// ----->  Add New Category <-----
let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjUzMCwiaWF0IjoxNzYyNzU1MDMxLCJleHAiOjE3NjMzNTk4MzF9.hi12Mr5B74egklyE3gU0sBaadsJM8p9hRFx7naQ5DoQ';
saveCategoryBtn.addEventListener('click', function () {
    fetch(base_url + '/categories',
        {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({
                name: categoryName.value
            })
        })
        .then(res => res.json())
        .then(data => {
            console.log('data ', data['message']);
            if (data['result'] === false) {
                console.log(data['result']);
                ShowError.innerHTML = `<span style="color: red ;">${data['message']}</span>`;
            }
            else {
                categoryName.value = '';
                ShowError.innerHTML = '';
                showToast("Category", data['message']);
            }
            getAllCategory();
        });
});
cancelCategoryBtn.addEventListener('click', function () {
    ShowError.innerHTML = ' ';
    categoryName.value = '';
});

// ----->  Update Category <-----
let category_id;
let newCategory;
function editCategory(id) {
    fetch(base_url + `/categories/${id}`)
        .then(res => res.json())
        .then(data => {
            console.log(id);
            console.log(data)
            let name = data.data.name;
            console.log(name);
            editCategoryName.value = `${name}`;
            category_id = id;
        });
}
document.getElementById('updateCategoryBtn').addEventListener('click', function () {
    console.log(category_id);
    fetch(base_url + `/categories/${category_id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(
                {
                    name: editCategoryName.value
                }
            ),
        })
        .then(res => res.json())
        .then(data => {
            getAllCategory();
            document.getElementById('editCategoryModal').classList.add('d-none');
            document.getElementById('editCategoryModal').classList.remove('show');
        });
});


// -----> Delete Category <-----
function deleteCategory(id) {
    document.getElementById('deleteCategoryBtn').addEventListener('click', function () {
        fetch(base_url + `/categories/${id}`,
            {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                }
            }
        )
            .then(res => res.json())
            .then(data => {
                showToast("Category", data.message);
            });
    });
}


// -----> Toast notification function <-----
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

    // -----> Trigger animation <-----
    setTimeout(() => toast.classList.add('show'), 10);

    // -----> Auto remove after 5 seconds <-----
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