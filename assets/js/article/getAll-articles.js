const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';
let all_articles = document.getElementById('all-article');

function fmDate(createDate){
    let fmCreateDate = new Date(createDate);
    return fmCreateDate.toDateString();
}

function getAll_Article(){
    fetch(`${BASE_URL}/articles?search=&_page=1&_per_page=9`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${myToken}`
        },
    })
    .then(res => res.json())
    .then(data => {
        data.data.items.forEach(element => {
            element.createdAt.toString();
                all_articles.innerHTML += `
                        <div class="col-md-4">
                            <article class="cool-article-card" onclick="viewDetail(${element.id})">
                                <div class="card-media" style="height: 250px; overflow: hidden;">
                                    <img src="${element.thumbnail}" alt="Sample thumbnail">
                                    <span class="category-pill"> ${element.category == null? element.category: element.category.name}</span>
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
    console.log(id);
    location.href = "detail-article.html";
}