const BASE_URL = "http://blogs.csm.linkpc.net/api/v1";
let idArt = localStorage.getItem("idArt");
let myToken = localStorage.getItem("token");

let articleTitle = document.getElementById("articleTitle");
let articleContent = document.getElementById("articleContent");
let articleCategory = document.getElementById("articleCategory");
let checkGateg = document.getElementById("checkGateg");

let haveCateg = null;
console.log(checkGateg);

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
      if (data.data.category == null) {
        articleCategory.options[0].text = "Please select category";
      } else {
        articleCategory.options[0].text = data.data.category.name;
        articleCategory.options[0].value = data.data.category.id;
        console.log(data.data.category.name);
        haveCateg = data.data.category.name;
      }
      articleTitle.value = data.data.title;
      articleContent.value = data.data.content;
    });
}
console.log(haveCateg);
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
