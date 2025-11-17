// Get creator id from sessionStorage when page loads
const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';
const myToken = localStorage.getItem('token');

function get_creator(){
    const creatorId = sessionStorage.getItem('creatorID');
    const articleID = sessionStorage.getItem('articleID');
    if(!creatorId) return;

    // Fetch both creator profile and articles
    fetch(`${BASE_URL}/articles/${articleID}`, {
        headers: { 'Authorization': `Bearer ${myToken}` }
    })
    .then(data => data.json())
    .then(data => {
        // Render creator profile
        const profile = data.data;
        const profileContainer = document.getElementById('creator-profile');
        if(data.result){
            profileContainer.innerHTML = `
                <div class="card p-4 sticky-top">
                    <div class="text-center">
                        <img src="${profile.creator.avatar}" 
                            alt="${profile.creator.firstName} ${profile.creator.lastName}" 
                            class="rounded-circle mb-3" 
                            width="120" height="120" 
                            style="object-fit:cover; border: 3px solid var(--primary-purple);">
                        <h5 class="fw-bold mb-2">${profile.creator.firstName} ${profile.creator.lastName}</h5>
                        <p class="text-muted small mb-3">Creator</p>
                    </div>
                </div>
            `;
        }
    })
    .catch(error => {
        console.error('Error fetching creator data:', error);
        const container = document.getElementById('creator-articles');
        if(container) container.innerHTML = '<div class="alert alert-danger"><i class="bi bi-exclamation-circle"></i> Failed to load creator articles.</div>';
    });

    fetch(`${BASE_URL}/articles/by/${creatorId}`, {
        headers: { 
            'Authorization': `Bearer ${myToken}` 
        }
    })
    .then(data => data.json())
    .then(data => {
        if(data.result){
            data.data.items.forEach(article => {
            const thumb = article.thumbnail || '../assets/images/logo.png';
            const title = article.title || 'Untitled';
            const content = (article.content || '').substring(0, 150);
            const date = article.createdAt ? new Date(article.createdAt).toLocaleDateString() : '';
            const catName = article.category?.name || 'null';
            const container = document.getElementById('creator-articles');
            container.innerHTML += `
                <div class="card mb-3 p-3 shadow-sm border-0 article-item" style="cursor:pointer; transition:all 0.2s;" onclick="viewArticle(${article.id})">
                    <div class="d-flex gap-3">
                        <img src="${thumb}" alt="${title}" width="120" height="90" style="object-fit:cover;" class="rounded">
                        <div class="flex-grow-1">
                            <div class="d-flex justify-content-between align-items-start mb-2">
                                <h6 class="mb-0 fw-bold">${title}</h6>
                                <span class="badge bg-primary-custom small">${catName}</span>
                            </div>
                            <p class="text-muted small mb-2">${content}...</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <small class="text-muted"><i class="bi bi-calendar"></i> ${date}</small>
                                <small class="text-primary fw-semibold">Read More →</small>
                            </div>
                        </div>
                    </div>
                </div>
            `;
    });
        }
    })
}
// Navigate to article detail page
function viewArticle(articleId){
    sessionStorage.setItem('articleID', articleId);
    location.href = 'detail-article.html';
}

// Auto-run when this script is loaded on the creator page
document.addEventListener('DOMContentLoaded', get_creator);
