<<<<<<< HEAD
// Article Management JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Sidebar Dropdown Toggle
    const myArticlesDropdown = document.getElementById('myArticlesDropdown');
    if (myArticlesDropdown) {
        myArticlesDropdown.addEventListener('click', function (e) {
            e.preventDefault();
            const parentLi = this.closest('.menu-item-dropdown');
            parentLi.classList.toggle('open');
        });
    }

    // Thumbnail Preview Functionality
    const thumbnailInput = document.getElementById('articleThumbnail');
    const previewImage = document.getElementById('previewImage');

    if (thumbnailInput) {
        thumbnailInput.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    previewImage.src = e.target.result;
                    previewImage.classList.remove('d-none');
                }
                reader.readAsDataURL(file);
            }
        });
    }

    // Create Article Form Submission
    const createArticleForm = document.querySelector('.create-article-form');
    if (createArticleForm) {
        createArticleForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const title = document.getElementById('articleTitle').value;
            const category = document.getElementById('articleCategory').value;
            const content = document.getElementById('articleContent').value;
            const thumbnail = document.getElementById('articleThumbnail').files[0];

            // Validate form
            if (!title || !category || !content || !thumbnail) {
                showToast('Error', 'Please fill in all required fields', 'error');
                return;
            }

            // Here you would typically send the data to your backend
            console.log('Article Data:', {
                title,
                category,
                content,
                thumbnail: thumbnail.name
            });

            // Show success message
            showToast('Success', 'Article published successfully!', 'success');

            // Reset form
            createArticleForm.reset();
            previewImage.classList.add('d-none');

            // Redirect to All Articles page
            setTimeout(() => {
                window.location.href = 'all-articles.html';
            }, 1500);
        });
    }

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();
            const tableRows = document.querySelectorAll('.articles-table tbody tr');

            tableRows.forEach(row => {
                const title = row.querySelector('td:nth-child(2)').textContent.toLowerCase();
                const category = row.querySelector('td:nth-child(3)').textContent.toLowerCase();

                if (title.includes(searchTerm) || category.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }

    // Delete article functionality
    const deleteButtons = document.querySelectorAll('.btn-outline-danger');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function () {
            if (confirm('Are you sure you want to delete this article?')) {
                const row = this.closest('tr');
                row.remove();
                showToast('Success', 'Article deleted successfully', 'success');
            }
        });
    });
});

// Toast notification function
function showToast(title, message, type = 'success') {
    const toastContainer = document.querySelector('.custom-toast-container') || createToastContainer();

    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;

    const iconClass = type === 'success' ? 'toast-success' : 'toast-fail';

    toast.innerHTML = `
        <div class="toast-icon ${iconClass}"></div>
=======
const API_BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';
const TOKEN = localStorage.getItem('token') || '';
console.log(TOKEN);

// Show notification message
function showToast(title, message, type = 'success') {
    let container = document.querySelector('.custom-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'custom-toast-container';
        document.body.appendChild(container);
    }

    const icon = type === 'success' ? 'toast-success' : 'toast-fail';
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type}`;
    toast.innerHTML = `
        <div class="toast-icon ${icon}"></div>
>>>>>>> origin/main
        <div class="flex-grow-1">
            <div>
                <span class="toast-title">${title}</span>
                <span class="toast-time">just now</span>
            </div>
            <div class="toast-message">${message}</div>
        </div>
<<<<<<< HEAD
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Auto remove after 5 seconds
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
=======
        <button class="toast-close" onclick="this.remove()">×</button>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => toast.remove(), 5000);
}

// Fetch categories (Promise style)
function getAllCateg() {
    const select = document.getElementById('articleCategory');
    if (!select) return;
    fetch(`${API_BASE_URL}/categories`, {
        headers: {
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + TOKEN,
            'Content-Type': 'application/json'
        }
    })
        .then((res) => res.json())
        .then(data => {
            const items = (data && data.data && data.data.items) ? data.data.items : [];
            items.forEach(item => {
                const opt = document.createElement('option');
                opt.value = item.id;
                opt.textContent = item.name;
                select.appendChild(opt);
            });
        })
        .catch(err => console.error('Error fetching categories:', err));
}

// Wait for page to load
window.onload = function () {
    // 1) Sidebar dropdown
    const dropdown = document.getElementById('myArticlesDropdown');
    if (dropdown) {
        dropdown.onclick = (e) => {
            e.preventDefault();
            dropdown.closest('.menu-item-dropdown').classList.toggle('open');
        };
    }

    // 2) Image preview
    const imageInput = document.getElementById('articleThumbnail');
    const preview = document.getElementById('previewImage');
    if (imageInput && preview) {
        imageInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                preview.src = ev.target.result;
                preview.classList.remove('d-none');
            };
            reader.readAsDataURL(file);
        };
    }

    // 3) Create article (Publish Now)
    let form = document.querySelector('.create-article-form');
    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();
            let title = document.getElementById('articleTitle').value.trim();
            let categoryRaw = document.getElementById('articleCategory').value;
            let categoryId = categoryRaw ? Number(categoryRaw) : null;
            let content = document.getElementById('articleContent').value.trim();
            let image = document.getElementById('articleThumbnail').files[0];

            if (!title || !categoryId || !content || !image) {
                showToast('Error', 'Please fill all fields', 'error');
                return;
            }

            if (title.length < 3) {
                showToast('Error', 'Title must be at least 3 characters', 'error');
                return;
            }
            if (content.length < 10) {
                showToast('Error', 'Content must be at least 10 characters', 'error');
                return;
            }

            fetch(`${API_BASE_URL}/articles`, {
                method: 'POST',
                headers: {
                    'Authorization': "Bearer " + TOKEN,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ title, content, categoryId })
            })
                .then((res) => res.json())
                .then(function (created) {
                    var articleId = created.id;
                    var formData = new FormData();
                    formData.append('thumbnail', image);
                    return fetch(API_BASE_URL + '/articles/' + articleId + '/thumbnail', {
                        method: 'POST',
                        headers: { 'Authorization': 'Bearer ' + TOKEN },
                        body: formData
                    });
                })
                .then(() => {
                    showToast('Success', 'Article published!', 'success');
                    form.reset();
                    if (preview) preview.classList.add('d-none');
                    setTimeout(() => { window.location.href = 'all-articles.html'; }, 1200);
                })
                .catch(err => {
                    let msg = 'Failed to publish article';
                    if (err) {
                        if (typeof err === 'string') msg = err;
                        else if (err.message) msg = err.message;
                        else if (err.errors) msg = Object.values(err.errors).join(', ');
                    }
                    console.error('Publish error', err);
                    showToast('Error', msg, 'error');
                })

        };
    }

    // 4) Load categories
    getAllCateg();
};
>>>>>>> origin/main
