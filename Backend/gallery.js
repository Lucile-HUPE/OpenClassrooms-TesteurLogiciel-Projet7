let gallery = document.querySelector(".gallery");
let filters = document.querySelector(".filters");

async function fetchWorks() {
    const response = await fetch("http://localhost:5678/api/works");
    const works = await response.json();

    gallery.innerHTML = "";
    works.forEach(work => {
        createWorkCard(work)
    });
}

function createWorkCard(work) {
    gallery.innerHTML += `
    	<figure>
			<img src="${work.imageUrl}" alt="${work.title}">
			<figcaption>${work.title}</figcaption>
		</figure>
    `;
}

async function fetchCategories() {
    const response = await fetch("http://localhost:5678/api/categories");
    const categories = await response.json();

    filters.innerHTML = "";
    createFilterButton("Tous", "selected_filter");
    categories.forEach(category => {
        createFilterButton(category.name, "unselected_filter")
    });
}

function createFilterButton(categoryName, selectionClass) {
    filters.innerHTML += `
    	<button type="button" class="filter ${selectionClass}">${categoryName}</button>
    `;
}

fetchCategories();
fetchWorks();