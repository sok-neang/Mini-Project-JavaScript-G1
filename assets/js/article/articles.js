const loading = document.getElementById("loadingOverlay");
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
    setTimeout(() => toast.remove(), 2000);
}

// Fetch categories (Promise style)
function getAllCateg() {
    const select = document.getElementById('articleCategory');
    if (!select) return;
    fetch(`${BASE_URL}/categories?_page=1&_per_page=100&sortBy=createdAt&sortDir=DESC`, {
        headers: {
            'Accept': 'application/json',
            'Authorization': 'Bearer ' + myToken,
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
    // Initialize Quill Editor if container exists
    const editorContainer = document.getElementById('editor-container');
    if (editorContainer) {
        quill = new Quill('#editor-container', {
            theme: 'snow',
            modules: {
                toolbar: [
                    [{ 'font': [] }],
                    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
                    ['bold', 'italic', 'underline', 'strike'],
                    [{ 'color': [] }, { 'background': [] }],
                    [{ 'script': 'sub' }, { 'script': 'super' }],
                    ['blockquote', 'code-block'],
                    [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                    [{ 'indent': '-1' }, { 'indent': '+1' }],
                    [{ 'align': [] }],
                    ['link', 'image', 'video'],
                    ['clean']
                ]
            },
            placeholder: 'Write content here...'
        });

        // Sync Quill content to hidden textarea
        quill.on('text-change', function () {
            const content = quill.root.innerHTML;
            document.getElementById('articleContent').value = content;
        });
    }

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
    const previewContainer = document.getElementById('thumbnailPreviewContainer');
    const removeBtn = document.getElementById('removeImageBtn');

    if (imageInput && preview) {
        imageInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                preview.src = ev.target.result;
                if (previewContainer) previewContainer.classList.remove('d-none');
            };
            reader.readAsDataURL(file);
        };
    }

    // Remove image button
    if (removeBtn && imageInput && preview && previewContainer) {
        removeBtn.onclick = function () {
            preview.src = '';
            previewContainer.classList.add('d-none');
            imageInput.value = '';
        };
    }

    // 3) Create article (Publish Now)
    let form = document.querySelector('.create-article-form');
    console.log(form)
    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();
            let title = document.getElementById('articleTitle').value.trim();
            let categoryRaw = document.getElementById('articleCategory').value;
            let categoryId = categoryRaw ? Number(categoryRaw) : null;

            // Get content from Quill editor
            let content = quill ? quill.root.innerHTML.trim() : document.getElementById('articleContent').value.trim();

            let image = document.getElementById('articleThumbnail').files[0];

            if (!title || !categoryId || !content) {
                showToast('Error', 'Please fill required fields (Title, Category, Content)', 'error');
                return;
            }

            if (title.length < 3) {
                showToast('Error', 'Title must be at least 3 characters', 'error');
                return;
            }

            // Check if content is empty (removing HTML tags)
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = content;
            const textContent = tempDiv.textContent || tempDiv.innerText || '';

            if (textContent.trim().length < 10) {
                showToast('Error', 'Content must be at least 10 characters', 'error');
                return;
            }
            loading.style.display = "flex";
            fetch(`${BASE_URL}/articles`, {
                method: 'POST',
                headers: {
                    'Authorization': "Bearer " + myToken,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ title, content, categoryId })
            })
                .then((res) => res.json())
                .then(function (created) {
                    var articleId = created.data.id;

                    // If image is uploaded, send it; otherwise skip
                    if (image) {
                        var formData = new FormData();
                        formData.append('thumbnail', image);
                        return fetch(BASE_URL + '/articles/' + articleId + '/thumbnail', {
                            method: 'POST',
                            headers: { 'Authorization': 'Bearer ' + myToken },
                            body: formData
                        }).then(res => res.json());
                    } else {
                        // No image uploaded, return success
                        return Promise.resolve({ success: true });
                    }
                })
                .then((thumbnailResponse) => {
                    loading.style.display = "none";
                    showToast('Success', 'Article published!', 'success');
                    form.reset();
                    if (quill) quill.setContents([]);
                    if (previewContainer) previewContainer.classList.add('d-none');

                    setTimeout(() => { window.location.href = 'all-articles.html'; }, 1000);

                })
                .catch(err => {
                    loading.style.display = "none";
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

    // Load categories
    getAllCateg();
};
