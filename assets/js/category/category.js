let base_url = "http://blogs.csm.linkpc.net/api/v1";
let category_tableBody = document.getElementById('categoryTableBody');


//  get all categories
fetch(base_url + '/categories')
    .then(res => res.json())
    .then(data => {
        let category = data.data.items;
        console.log("data",data.data.items);
        category.forEach((el)=> {
            category_tableBody.innerHTML +=
                `<tr data-category="${el.name}">
                <td class="fw-medium">${el.name}</td>
                <td>
                    <div class="action-buttons">
                        <button
                            class="btn btn-sm btn-outline-primary edit-category-btn"
                            title="Edit" data-name="${el.name}">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button
                            class="btn btn-sm btn-outline-danger delete-category-btn"
                            title="Delete">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>`;
        });
    });