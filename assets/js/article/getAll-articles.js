let all_articles = document.getElementById("all-article");
function fmDate(createDate) {
  let fmCreateDate = new Date(createDate);
  return fmCreateDate.toDateString();
}

function getAll_Article() {
  fetch(
    `${BASE_URL}/articles?search=&_page=1&_per_page=9&sortBy=content&sortDir=asc`,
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
    <article class="cool-article-card" onclick="viewDetail(${element.id})">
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

            <!-- fixed preview -->
            <p class="card-excerpt line-1 py-2">${shortText}</p>

            <div class="d-flex justify-content-between align-items-center mt-2">
                <div class="cool-author">
                    <img src="${
                      element.creator.avatar
                    }" alt="Author" class="author-avatar">
                    <div class="small">
                        <strong>${element.creator.firstName} ${
          element.creator.lastName
        }</strong><br>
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

function htmlToText(html) {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || "";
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

// //Pagination Logic
// const postsPerPage = 12;
// let currentPage = 1;
// let posts = [];
// let totalPosts = null;

// function displayPosts() {
//   const postList = all_articles || document.getElementById("post-list");
//   if (!postList) return;
//   postList.innerHTML = "";

//   posts.forEach((post) => {
//     const postElement = document.createElement("div");
//     postElement.classList.add("article-box", "col-md-4");
//     postElement.innerHTML = `
//             <article class="cool-article-card" onclick="viewDetail(${post.id})">
//                 <div class="card-media" style="height: 250px; overflow: hidden;">
//                     <img src="${post.thumbnail}" alt="Sample thumbnail">
//                     <span class="category-pill"> ${
//                       post.category == null ? post.category : post.category.name
//                     }</span>
//                 </div>
//                 <div class="card-body">
//                     <h5 class="card-title">${post.title}</h5>
//                     <p class="card-excerpt line-1 py-2">${post.content}</p>
//                     <div class="d-flex justify-content-between align-items-center mt-2"></div>
//                         <div class="cool-author">
//                             <img src="${
//                               post.creator.avatar
//                             }" alt="Author" class="author-avatar">
//                             <div class="small"><strong>${
//                               post.creator.firstName
//                             } ${post.creator.lastName}</strong>
//                             <br>${fmDate(post.createdAt)}</div>
//                         </div>
//                         <a href="detail-article.html" class="btn btn-sm btn-primary-custom">Read</a>
//                     </div>
//                 </div>
//             </article>
//         `;
//     postList.appendChild(postElement);
//   });
//   updatePaginationInfo();
// }

// function updatePaginationInfo() {
//   const infoId = "pagination-info";
//   let infoEl = document.getElementById(infoId);
//   const pagination = document.getElementById("pagination");
//   if (!infoEl) {
//     infoEl = document.createElement("div");
//     infoEl.id = infoId;
//     infoEl.className = "d-flex justify-content-between align-items-center mt-3";
//     if (pagination && pagination.parentNode) {
//       pagination.parentNode.insertBefore(infoEl, pagination);
//     } else if (all_articles && all_articles.parentNode) {
//       all_articles.parentNode.insertBefore(infoEl, all_articles.nextSibling);
//     } else {
//       document.body.appendChild(infoEl);
//     }
//   }

//   const total = totalPosts !== null ? totalPosts : null;
//   const start = posts.length === 0 ? 0 : (currentPage - 1) * postsPerPage + 1;
//   const end = posts.length === 0 ? 0 : start + posts.length - 1;
//   if (total !== null) {
//     infoEl.innerHTML = `<small class="text-muted">Showing ${start} to ${end} of ${total} entries</small>`;
//   } else {
//     infoEl.innerHTML = `<small class="text-muted">Showing ${start} to ${end} (page items: ${posts.length})</small>`;
//   }
// }

// function setupPagination() {
//   const pagination = document.getElementById("pagination");
//   pagination.innerHTML = "";

//   const totalPages = totalPosts ? Math.ceil(totalPosts / postsPerPage) : null;
//   if (totalPages !== null && totalPages <= 1) return;

//   // Previous button
//   const prevItem = document.createElement("li");
//   prevItem.classList.add("page-item");
//   if (currentPage === 1) prevItem.classList.add("disabled");
//   const prevLink = document.createElement("a");
//   prevLink.classList.add("page-link");
//   prevLink.href = "#";
//   prevLink.setAttribute("aria-label", "Previous");
//   prevLink.textContent = "Previous";
//   prevLink.addEventListener("click", function (e) {
//     e.preventDefault();
//     if (currentPage > 1) {
//       currentPage--;
//       fetchPosts();
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   });
//   prevItem.appendChild(prevLink);
//   pagination.appendChild(prevItem);

//   if (totalPages) {
//     const maxButtons = 5;
//     const side = 1;
//     let startPage = 1;
//     let endPage = totalPages;

//     if (totalPages > maxButtons) {
//       startPage = Math.max(1, currentPage - side);
//       endPage = Math.min(totalPages, currentPage + side);

//       if (currentPage <= side + 1) {
//         startPage = 1;
//         endPage = 1 + side * 2;
//       } else if (currentPage >= totalPages - side) {
//         startPage = totalPages - side * 2;
//         endPage = totalPages;
//       }
//     }

//     const appendPage = (i) => {
//       const pageItem = document.createElement("li");
//       pageItem.classList.add("page-item");
//       if (i === currentPage) pageItem.classList.add("active");
//       const pageLink = document.createElement("a");
//       pageLink.classList.add("page-link");
//       pageLink.href = "#";
//       pageLink.textContent = i;
//       pageLink.addEventListener("click", function (e) {
//         e.preventDefault();
//         currentPage = i;
//         fetchPosts();
//         window.scrollTo({ top: 0, behavior: "smooth" });
//       });
//       pageItem.appendChild(pageLink);
//       pagination.appendChild(pageItem);
//     };
//     appendPage(1);

//     if (startPage > 2) {
//       const ell = document.createElement("li");
//       ell.classList.add("page-item", "disabled");
//       ell.innerHTML = '<span class="page-link">&hellip;</span>';
//       pagination.appendChild(ell);
//     }

//     for (
//       let i = Math.max(2, startPage);
//       i <= Math.min(endPage, totalPages - 1);
//       i++
//     ) {
//       appendPage(i);
//     }

//     if (endPage < totalPages - 1) {
//       const ell2 = document.createElement("li");
//       ell2.classList.add("page-item", "disabled");
//       ell2.innerHTML = '<span class="page-link">&hellip;</span>';
//       pagination.appendChild(ell2);
//     }

//     if (totalPages > 1) appendPage(totalPages);
//   } else {
//     const pageItem = document.createElement("li");
//     pageItem.classList.add("page-item", "active");
//     const pageLink = document.createElement("span");
//     pageLink.classList.add("page-link");
//     pageLink.textContent = `Page ${currentPage}`;
//     pageItem.appendChild(pageLink);
//     pagination.appendChild(pageItem);
//   }

//   // Next button
//   const nextItem = document.createElement("li");
//   nextItem.classList.add("page-item");
//   const nextLink = document.createElement("a");
//   nextLink.classList.add("page-link");
//   nextLink.href = "#";
//   nextLink.setAttribute("aria-label", "Next");
//   nextLink.textContent = "Next";
//   const isLastPage = totalPages
//     ? currentPage >= totalPages
//     : posts.length < postsPerPage;
//   if (isLastPage) nextItem.classList.add("disabled");

//   nextLink.addEventListener("click", function (e) {
//     e.preventDefault();
//     if (!isLastPage) {
//       currentPage++;
//       fetchPosts();
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     }
//   });
//   nextItem.appendChild(nextLink);
//   pagination.appendChild(nextItem);
// }

// function fetchPosts() {
//   const url = `${BASE_URL}/articles?search=&_page=${currentPage}&_per_page=${postsPerPage}`;
//   fetch(url, {
//     method: "GET",
//     headers: {
//       Authorization: `Bearer ${myToken}`,
//     },
//   })
//     .then((res) => res.json())
//     .then((data) => {
//       posts = data && data.data && data.data.items ? data.data.items : [];
//       totalPosts = null;
//       if (data && data.data) {
//         const d = data.data;
//         totalPosts =
//           d.total ||
//           d.totalItems ||
//           d.count ||
//           (d.meta && (d.meta.total || d.meta.totalItems)) ||
//           (data.meta && (data.meta.total || data.meta.totalItems)) ||
//           null;
//       }

//       displayPosts();
//       setupPagination();
//     });
// }

// fetchPosts();
