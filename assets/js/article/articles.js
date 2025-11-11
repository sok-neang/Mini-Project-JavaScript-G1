// ===== Article Management with API Integration =====
// API Endpoints:
// 1. POST   /articles              - Create new article
// 2. POST   /articles/{id}/thumbnail - Upload thumbnail
// 3. DELETE /articles/{id}/thumbnail - Delete thumbnail

// API Configuration
const API_BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';

// Wait for page to load
window.onload = function () {

    // 1. Toggle dropdown menu in sidebar
    const dropdown = document.getElementById('myArticlesDropdown');
    if (dropdown) {
        dropdown.onclick = (e) => {
            e.preventDefault();
            dropdown.closest('.menu-item-dropdown').classList.toggle('open');
        };
    }

    // 2. Show image preview when file selected
    const imageInput = document.getElementById('articleThumbnail');
    const preview = document.getElementById('previewImage');

    if (imageInput) {
        imageInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    preview.src = e.target.result;
                    preview.classList.remove('d-none');
                };
                reader.readAsDataURL(file);
            }
        };
    }

    // 3. Handle create article form
    const form = document.querySelector('.create-article-form');
    if (form) {
        form.onsubmit = async (e) => {
            e.preventDefault();

            // Get form data
            const title = document.getElementById('articleTitle').value;
            const category = document.getElementById('articleCategory').value;
            const content = document.getElementById('articleContent').value;
            const image = document.getElementById('articleThumbnail').files[0];

            // Check if all fields filled
            if (!title || !category || !content || !image) {
                showToast('Error', 'Please fill all fields', 'error');
                return;
            }

            try {
                // Step 1: Create article
                const articleData = {
                    title: title,
                    category: category,
                    content: content
                };

                const createResponse = await fetch(`${API_BASE_URL}/articles`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(articleData)
                });

                if (!createResponse.ok) {
                    throw new Error('Failed to create article');
                }

                const createdArticle = await createResponse.json();
                const articleId = createdArticle.id;

                // Step 2: Upload thumbnail
                const formData = new FormData();
                formData.append('thumbnail', image);

                const uploadResponse = await fetch(`${API_BASE_URL}/articles/${articleId}/thumbnail`, {
                    method: 'POST',
                    body: formData
                });

                if (!uploadResponse.ok) {
                    throw new Error('Failed to upload thumbnail');
                }

                // Success!
                showToast('Success', 'Article published!', 'success');

                // Clear form and redirect
                form.reset();
                preview.classList.add('d-none');
                setTimeout(() => window.location.href = 'all-articles.html', 1500);

            } catch (error) {
                console.error('Error:', error);
                showToast('Error', 'Failed to publish article', 'error');
            }
        };
    }

    // 4. Search articles
    const searchBox = document.querySelector('.search-box input');
    if (searchBox) {
        searchBox.oninput = (e) => {
            const search = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('.articles-table tbody tr');

            rows.forEach(row => {
                const title = row.querySelector('td:nth-child(2)').textContent.toLowerCase();
                const category = row.querySelector('td:nth-child(3)').textContent.toLowerCase();
                row.style.display = (title.includes(search) || category.includes(search)) ? '' : 'none';
            });
        };
    }

    // 5. Delete article
    document.querySelectorAll('.btn-outline-danger').forEach(btn => {
        btn.onclick = async function () {
            if (confirm('Delete this article?')) {
                const row = this.closest('tr');
                const articleId = row.getAttribute('data-article-id'); // You need to add this attribute to your table rows

                try {
                    // Delete thumbnail first
                    if (articleId) {
                        const response = await fetch(`${API_BASE_URL}/articles/${articleId}/thumbnail`, {
                            method: 'DELETE'
                        });

                        if (!response.ok) {
                            throw new Error('Failed to delete thumbnail');
                        }
                    }

                    // Remove row from table
                    row.remove();
                    showToast('Success', 'Article deleted', 'success');

                } catch (error) {
                    console.error('Error:', error);
                    showToast('Error', 'Failed to delete article', 'error');
                }
            }
        };
    });
};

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
        <div class="flex-grow-1">
            <div>
                <span class="toast-title">${title}</span>
                <span class="toast-time">just now</span>
            </div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.remove()">×</button>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => toast.remove(), 5000);
}
