let id_creator = sessionStorage.getItem('creatorID');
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
        show.innerHTML = '';
        data.data.items.forEach(creator => {
            show.innerHTML += `
                <div class="card mb-3 p-3 shadow-sm rounded">
                    <img src="${creator.thumbnail}" class="rounded mb-2" alt="thumbnail" width="100%">
                    <h5>${creator.title}</h5>
                    <p class="text-muted mb-1">${new Date(creator.createdAt).toLocaleString()}</p>
                    <p>${creator.content}</p>
                </div>
            `;
        });
    })
}
get_creator();
