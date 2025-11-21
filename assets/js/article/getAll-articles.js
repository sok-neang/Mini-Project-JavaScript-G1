let all_articles = document.getElementById("all-article");
let page = 1;
const loading = document.getElementById("loadingOverlay");


function fmDate(createDate) {
  let fmCreateDate = new Date(createDate);
  return fmCreateDate.toDateString();
}

function getAll_Article() {
  loading.style.display = "flex";
  fetch(
    `${BASE_URL}/articles?search=&_page=${page}&_per_page=9&sortBy=content&sortDir=asc`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${myToken}`,
      },
    }
  )
    .then((res) => res.json())
    .then((data) => {
      data.data.items.forEach((element) => {
        element.createdAt.toString();

        // convert Quill HTML content → plain text
        const plainText = htmlToText(element.content);

        // shorten to 100 characters
        const shortText = shortenText(plainText, 40);
        all_articles.innerHTML += `
          <div class="col-md-4 article-box">
              <article class="cool-article-card" onclick="viewDetail(${
                element.id
              })">
                  <div class="card-media" style="height: 250px; overflow: hidden;">
                      <img src="${element.thumbnail}" alt="Sample thumbnail">
                      <span class="category-pill">${
                        element.category == null
                          ? element.category
                          : element.category.name
                      }</span>
                  </div>
                  <div class="card-body">
                      <h5 class="card-title">${element.title}</h5>
                      <p class="card-excerpt line-1 py-2">${shortText}</p>
                      <div class="d-flex justify-content-between align-items-center mt-2">
                          <div class="cool-author">
                              <img src="${
                                element.creator.avatar
                              }" alt="Author" class="author-avatar">
                              <div class="small">
                                  <strong>${element.creator.firstName} ${
                                    element.creator.lastName}</strong><br>
                                  ${fmDate(element.createdAt)}
                              </div>
                          </div>
                      </div>
                  </div>
              </article>
          </div>
        `;
      });
    });
    loading.style.display = "none";
}
getAll_Article();

// -----> function to view detail article <-----
function viewDetail(id) {
  sessionStorage.setItem("articleID", id);
  location.href = "detail-article.html";
}

function shortenText(text, maxLength = 100) {
  if (text.length > maxLength) {
    return text.substring(0, maxLength) + "...";
  }
  return text;
}

// Function to convert HTML to plain text
function htmlToText(html) {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || "";
}

// Search Functionality from all articles in API
function searchArticles() {
  const searchInput = document.getElementById("search-input").value;
  all_articles.innerHTML = "";
  page = 1;
  console.log(searchInput);
  fetch(`${BASE_URL}/articles?search=${encodeURIComponent(searchInput)}&_page=${page}&_per_page=9&sortBy=content&sortDir=asc`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${myToken}`,
      },
    }
  )
    .then((res) => res.json())
    .then((data) => {
      data.data.items.forEach((element) => {
        element.createdAt.toString();
        const plainText = htmlToText(element.content);
        const shortText = shortenText(plainText, 20);

        all_articles.innerHTML += `
          <div class="col-md-4 article-box">
              <article class="cool-article-card" onclick="viewDetail(${
                element.id
              })">
                  <div class="card-media" style="height: 250px; overflow: hidden;">
                      <img src="${element.thumbnail}" alt="Sample thumbnail">
                      <span class="category-pill">${
                        element.category == null
                          ? element.category
                          : element.category.name
                      }</span>
                  </div>
                  <div class="card-body">
                      <h5 class="card-title">${element.title}</h5>
                      <p class="card-excerpt line-1 py-2">${shortText}</p>
                      <div class="d-flex justify-content-between align-items-center mt-2">
                          <div class="cool-author">
                              <img src="${
                                element.creator.avatar
                              }" alt="Author" class="author-avatar">
                              <div class="small">
                                  <strong>${element.creator.firstName} ${
                                    element.creator.lastName}</strong><br>
                                  ${fmDate(element.createdAt)}
                              </div>
                          </div>
                      </div>
                  </div>
              </article>
          </div>
        `;
      });
    });
}

//See More Button , show only 6 articles at first
function seeMoreBtn() {
  page += 1;
  getAll_Article();
}