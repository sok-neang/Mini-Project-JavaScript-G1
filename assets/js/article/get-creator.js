let id_creator = sessionStorage.getItem('articleID');
let show = document.getElementById('creator-articles');
const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';
const myToken = localStorage.getItem('token');

function get_creator() {
    fetch(`${BASE_URL}/articles/by/${id_creator}?_page=1&_per_page=10&sortBy=createdAt&sortDir=asc`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${myToken}`
        }
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        show.innerHTML = '';
        data.data.items.forEach(article => {
            show.innerHTML += `
                <div class="card mb-3 p-3 shadow-sm rounded">
                    <img src="${article.thumbnail}" class="rounded mb-2" alt="thumbnail" width="100%">
                    <h5>${article.title}</h5>
                    <p class="text-muted mb-1">${new Date(article.createdAt).toLocaleString()}</p>
                    <p>${article.content}</p>
                </div>
            `;
        });
    })
    .catch(err => console.log('Error:', err));
}

get_creator();
