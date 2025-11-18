let idArt = localStorage.getItem("idArt");
const BASE_URL = 'http://blogs.csm.linkpc.net/api/v1';
let myToken = localStorage.getItem('token')
let articleTitle = document.getElementById("articleTitle");
let articleContent = document.getElementById("articleContent");
let articleCategory = document.getElementById("articleCategory");
let checkGateg = document.getElementById("checkGateg");
let imgArtShow = document.getElementById("imgArt");
let inImgArt = document.getElementById("articleImage");
const loading = document.getElementById("loadingOverlay");

function getImage() {
  let file = inImgArt.files[0];
  if (file) {
    imgArtShow.src = URL.createObjectURL(file);

    let formData = new FormData();
    formData.append("thumbnail", file);
    loading.style.display = "flex";
    fetch(`${BASE_URL}/articles/${idArt}/thumbnail`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${myToken}`,
      },
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        showToast("Uploaded image Success!");
        loading.style.display = "none";
      })
  }
}

function getArt() {
  loading.style.display = "flex";
  fetch(`${BASE_URL}/articles/${idArt}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${myToken}`,
    },
  })
    .then((res) => res.json())
    .then((artID) => {
      fetch(`${BASE_URL}/categories?_page=1&_per_page=100&sortBy=createdAt&sortDir=DESC`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${myToken}`,
        },
      })
        .then((res) => res.json())
        .then((dataCateg) => {
          // -----> store to short syntax
          let itemsCateg = dataCateg.data.items;
          if (artID.data.category == null) {
            articleCategory.options[0].text = "Please select category";
            itemsCateg.forEach((element) => {
              articleCategory.innerHTML += `
            <option value="${element.id}">${element.name}</option>
        `;
            });
          } else {
            articleCategory.options[0].text = artID.data.category.name;
            articleCategory.options[0].value = artID.data.category.id;

            // -----> filter fin differrent id catagory
            const filDiffCateg = itemsCateg.filter(
              (itemsCateg) => itemsCateg.id != artID.data.category.id
            );
            filDiffCateg.forEach((element) => {
              articleCategory.innerHTML += `
            <option value="${element.id}">${element.name}</option>
        `;
            });
          }
        });
      loading.style.display = "none";
      articleTitle.value = artID.data.title;
      articleContent.value = artID.data.content;
      imgArtShow.src = artID.data.thumbnail;
    });
}
getArt();

// -----> update Article <-----
function updateArt(event) {
  event.preventDefault();
  loading.style.display = "flex";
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
      showToast(data.message);
      loading.style.display = "none";
      setTimeout(() => {
        window.location.href = 'all-articles.html';
      }, 1000);
    })
    .catch((err) => {
      loading.style.display = "none";
      showToast("Failed to update article");
      console.error(err);
    });
}

function triggerFileInput() {
  document.getElementById("articleImage").click();
}