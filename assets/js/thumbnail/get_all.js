const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
let authToken = localStorage.getItem('authToken');

function getAll() {
  fetch(`${BASE_URL}/articles`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(authToken && { 'Authorization': `Bearer ${authToken}` }) // add only if token exists
    }
  })
    .then(response => {
      return response.json();
    })
    .then(data => {
      console.log('Fetched articles:', data);

      // assuming data.articles is an array
      let html = '';
      data.articles.forEach(article => {
        html += `
          <div class="col-md-3 mb-4">
            <div class="article-card">
              <img src="${article.thumbnail_url}" alt="${article.title}" class="img-fluid">
            </div>
            <div class="article-card-body">
              <h6 class="article-title">${article.title}</h6>
              <p class="article-excerpt">${article.excerpt}</p>
            </div>
          </div>
        `;
      });

      document.getElementById('articlesContainer').innerHTML = html;
    })
    .catch(error => {
      console.error('Error fetching articles:', error);
    });
}
