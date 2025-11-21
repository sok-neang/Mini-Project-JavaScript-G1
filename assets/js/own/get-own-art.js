let tbArticle_body = document.getElementById("tbArticle-body");
const loading = document.getElementById("loadingOverlay");
let pageOwnArt = 1;

function fmDate(createDate){
    let fmCreateDate = new Date(createDate);
    return fmCreateDate.toDateString();
}

function getAllArt() {
  loading.style.display = "flex";
  fetch(`${BASE_URL}/articles/own?search=&_page=${pageOwnArt}&_per_page=10&sortBy=createdAt&sortDir=desc`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    }
  })
    .then((res) => res.json())
    .then((data) => {
      let itemsArt = data.data.items;
      tbArticle_body.innerHTML = ""; // clear row
      itemsArt.forEach((element) => {
        tbArticle_body.innerHTML += `
            <tr id="row-${element.id}">
                <td>
                    <div class="article-thumbnail">
                        <img src="${element.thumbnail}" alt="Thumbnail"
                        class="img-fluid rounded">
                        </div>
                </td>
                <td class="fw-medium">${element.title}</td>
                <td><span class="badge bg-primary-custom">${
                  element.category == null
                    ? ""
                    : element.category.name
                }</span></td>
                <td class="text-muted small">${fmDate(element.createdAt)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-outline-primary"
                            title="Edit" onclick="updateArt(${element.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger"
                            title="Delete" data-bs-toggle="modal" data-bs-target="#deleteArtModal"
                             onclick="getArtId(${element.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
      });
      loading.style.display = "none"; 
    })
}
getAllArt();

// remove style from bntDelete cuz it's have error when we click btn close in modal 
document.getElementById('btnClose').onclick = () => {
  document.getElementById('deleteArtModal').removeAttribute('style');
}

// -----> search article <-----
function searchArticle(){
  let valueSearchArt = document.getElementById('articleSearchByOwn').value.trim();
  fetch(`${BASE_URL}/articles/own?search=${valueSearchArt}&_page=${pageOwnArt}&_per_page=10&sortBy=createdAt&sortDir=asc`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    }
  })
    .then((res) => res.json())
    .then((data) => {
      let itemsArt = data.data.items;
      tbArticle_body.innerHTML = ""; // clear row
      itemsArt.forEach((element) => {
        tbArticle_body.innerHTML += `
            <tr id="row-${element.id}">
                <td>
                    <div class="article-thumbnail">
                        <img src="${element.thumbnail}" alt="Thumbnail"
                        class="img-fluid rounded">
                        </div>
                </td>
                <td class="fw-medium">${element.title}</td>
                <td><span class="badge bg-primary-custom">${
                  element.category == null
                    ? ""
                    : element.category.name
                }</span></td>
                <td class="text-muted small">${fmDate(element.createdAt)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-outline-primary"
                            title="Edit" onclick="updateArt(${element.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger"
                            title="Delete" data-bs-toggle="modal" data-bs-target="#deleteArtModal"
                             onclick="getArtId(${element.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
      });
    })
}

function seeMoreBtnArt(){
  pageOwnArt += 1;
  getAllArt();
}

// -----> to update article page <-----
function updateArt(idArt){
  localStorage.setItem('idArt', idArt);
  location.href = 'update-artHT.html';
}