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
                        <div class="col-md-4 article-box">
                            <div class="article-card card" onclick="viewDetail(${element.id})">
                                <img src="${element.thumbnail}" class="card-img-top" alt="..." height="220px">
                                <h5 class="mt-1 mb-2">${element.title}</h5>
                                <p class="mb-2">${element.content}</p>
                                <div class="author-info mb-2">
                                    <div class="author-circle">
                                        <img src="${element.creator.avatar}" class="rounded-circle" alt="" width="30px">
                                    </div>
                                    <p>${element.creator.firstName} ${element.creator.lastName}</p>
                                </div>
                                <small>${fmDate(element.createdAt)}</small>
                            </div>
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




const articleSearch = document.getElementById('articleSearch');

if (articleSearch) {
    articleSearch.addEventListener('input', function (e) {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.article-box');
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