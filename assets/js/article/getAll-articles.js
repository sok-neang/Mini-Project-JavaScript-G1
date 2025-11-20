let all_articles = document.getElementById("all-article");
let page = 1;

function fmDate(createDate) {
  let fmCreateDate = new Date(createDate);
  return fmCreateDate.toDateString();
}

function getAll_Article() {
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
}
getAll_Article();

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

const articleSearch = document.getElementById("articleSearch");

if (articleSearch) {
  articleSearch.addEventListener("input", function (e) {
    const searchTerm = e.target.value.toLowerCase();
    const cards = document.querySelectorAll(".col-md-4");
    console.log(cards);
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.querySelector("h5").textContent.toLowerCase();
      const content = card.querySelector("p").textContent.toLowerCase();

      if (title.includes(searchTerm) || content.includes(searchTerm)) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });
  });
}

function htmlToText(html) {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || "";
}

//See More Button , show only 6 articles at first
function seeMoreBtn() {
  page += 1;
  getAll_Article();
}