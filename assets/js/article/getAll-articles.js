let all_articles = document.getElementById('all-article');

function fmDate(createDate) {
    let fmCreateDate = new Date(createDate);
    return fmCreateDate.toDateString();
}

function getAll_Article() {
    fetch(`${BASE_URL}/articles`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${myToken}`
        },
    })
        .then(res => res.json())
        .then(data => {
            data.data.items.forEach(element => {
                element.createdAt.toString();
                const thumbnailSrc = element.thumbnail || 'https://via.placeholder.com/400x250/7B57E0/ffffff?text=No+Image';
                all_articles.innerHTML += `
                        <div class="col-md-4">
                            <article class="cool-article-card" onclick="viewDetail(${element.id})">
                                <div class="card-media" style="height: 250px; overflow: hidden;">
                                    <img src="${thumbnailSrc}" alt="Article thumbnail">
                                    <span class="category-pill"> ${element.category == null ? element.category : element.category.name}</span>
                                </div>
                                <div class="card-body">
                                    <h5 class="card-title">${element.title}</h5>
                                    <p class="card-excerpt line-1 py-2">${element.content}</p>
                                    <div class="d-flex justify-content-between align-items-center mt-2">
                                        <div class="cool-author">
                                            <img src="${element.creator.avatar}" alt="Author" class="author-avatar">
                                            <div class="small"><strong>${element.creator.firstName} ${element.creator.lastName}</strong>
                                            <br>${fmDate(element.createdAt)}</div>
                                        </div>
                                        <a href="detail-article.html" class="btn btn-sm btn-primary-custom">Read</a>
                                    </div>
                                </div>
                            </article>
                        </div>
                    `

            });
        })
}
getAll_Article()

function viewDetail(id) {
    sessionStorage.setItem("articleID", id);
    location.href = "detail-article.html";
}
    
const articleSearch = document.getElementById('articleSearch');

if (articleSearch) {
    articleSearch.addEventListener('input', function (e) {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.col-md-4');
        console.log(cards);
        let visibleCount = 0;

        cards.forEach(card => {
            const title = card.querySelector('h5').textContent.toLowerCase();
            const content = card.querySelector('p').textContent.toLowerCase();

            if (title.includes(searchTerm) || content.includes(searchTerm)) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
    });
}