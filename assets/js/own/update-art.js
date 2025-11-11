const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
let idArt = localStorage.getItem("idArt");
let myToken = localStorage.getItem("token");

let articleTitle = document.getElementById("articleTitle");
let articleContent = document.getElementById("articleContent");
let articleCategory = document.getElementById("articleCategory");

function getAllArt() {
  fetch(`${BASE_URL}/articles/${idArt}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      console.log();
      articleTitle.value = data.data.title;
      articleContent.value = data.data.content  ;
    })
}
getAllArt();
function getAllCateg() {
  fetch(`${BASE_URL}/categories`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
  })
    .then((res) => res.json())
    .then((data) => {
      //   -----> store
      let itemsCateg = data.data.items;
      itemsCateg.forEach((element) => {
        articleCategory.innerHTML += `
            <option value="${element.id}">${element.name}</option>
        `;
      });
    })
    .catch((err) => {})
    .finally(() => {
      // loadingOverlay.style.display = "none";
    });
}
getAllCateg();

function updateArt(event) {
  event.preventDefault();
  console.log(Number(articleCategory.value));
  let datas = {
    title: articleTitle.value,
    content: articleContent.value,
    categoryId: Number(articleCategory.value),
  };
  fetch(`${BASE_URL}/articles/${idArt}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
    body: JSON.stringify(datas),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
    });
}
