// Note BASE_URL and token declar in getProfileMini so don't declar this
let id = sessionStorage.getItem("articleID");
let all_articles = document.getElementById('all-article');

function article_Detail(){
    fetch(`${BASE_URL}/articles/${id}`, {
    method: 'GET',
    headers: {
        'Authorization': `Bearer ${myToken}`
    },
    })
    .then(res => res.json())
    .then(data => {
        const article = data.data;
        all_articles.innerHTML = `
            <div class="col-12">
                <div class="article-detail-card px-4">
                    <img src="${article.thumbnail}" class="img-fluid object-fit-cover rounded-3" 
                        alt="Article Thumbnail" height="400px" style="max-height: 400px; width: 100%;">
                    <div class="article-header">
                        <h2 class="fw-bolder my-4">Title : ${article.title}</h2>
                        
                        <div class="d-flex align-items-center justify-content-between small">
                            <div class="d-flex align-items-center gap-3">
                                <img onclick="creator_ID(${article.creator.id})" src="${article.creator.avatar}" class="rounded-circle" alt="Author Avatar" width="40" height="40">
                                <span class="fw-semibold text-primary">${article.creator.firstName} ${article.creator.lastName}</span>
                            </div>
                            <span>
                                <i class="bi bi-calendar me-1"></i> Published on: ${new Date(article.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                    <div class="article-content fs-5 text-break">
                        <p>Content : ${article.content}</p> 
                    </div>
                    <div class="mt-4 pt-3 border-top">
                        <span class="badge bg-primary-subtle text-primary-emphasis rounded-pill p-2">
                            Category: ${article.category == null? article.category: article.category.name}
                        </span>
                    </div>
                </div>
            </div>
        `;
    })
    .catch(error => {
        console.error('Error fetching article details:', error);
        all_articles.innerHTML = `
        <div class="col-12">
            <div class="alert alert-danger">
                Could not load article details.
            </div>
        </div>`;
    });
}
article_Detail();

function creator_ID(id) {
    sessionStorage.setItem("creatorID", id);
    location.href = "creator.html";
}