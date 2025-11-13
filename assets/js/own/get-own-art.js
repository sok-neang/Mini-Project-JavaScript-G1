const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
let myToken = localStorage.getItem("token");
let tbArticle_body = document.getElementById("tbArticle-body");

function fmDate(createDate){
    let fmCreateDate = new Date(createDate);
    return fmCreateDate.toDateString();
}

function getAllArt() {
  fetch(`${BASE_URL}/articles/own`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    }
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      let itemsArt = data.data.items;
      console.log(itemsArt);
      itemsArt.forEach((element) => {
        console.log(element.thumbnail);
        tbArticle_body.innerHTML += `
            <tr>
                <td>
                    <div class="article-thumbnail">
                        <img src="${element.thumbnail}" alt="Thumbnail"
                        class="img-fluid rounded">
                        </div>
                </td>
                <td class="fw-medium">${element.title}</td>
                <td><span class="badge bg-primary-custom">${
                  element.category == null
                    ? element.category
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
                            title="Delete">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
      });
    })
    .catch((err) => {})
    .finally(() => {
      // loadingOverlay.style.display = "none";
    });
}
getAllArt();

function updateArt(idArt){
  localStorage.setItem('idArt', idArt);
  location.href = 'update-art.html'
}
