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
    // Handle old calling pattern where only message was passed
    if (arguments.length === 1) {
        message = title;
        title = 'Notification';
        type = 'success';
    } else if (arguments.length === 2) {
        // If second param looks like a type (success/error), swap them
        if (message === 'success' || message === 'error' || message === 'fail') {
            type = message;
            message = title;
            title = type === 'success' ? 'Success' : 'Error';
        }
    }

    // Normalize error type to fail for CSS compatibility
    const toastType = type === 'error' ? 'fail' : type;

    const toastContainer = document.querySelector('.custom-toast-container') || createToastContainer();

    const toast = document.createElement('div');
    toast.className = `custom-toast ${toastType}`;

    const iconClass = toastType === 'success' ? 'toast-success' : 'toast-fail';

    toast.innerHTML = `
        <div class="toast-icon ${iconClass}"></div>
        <div class="flex-grow-1">
            <div>
                <span class="toast-title">${title}</span>
                <span class="toast-time">just now</span>
            </div>
            <div class="toast-message">${message || ''}</div>
        </div>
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
