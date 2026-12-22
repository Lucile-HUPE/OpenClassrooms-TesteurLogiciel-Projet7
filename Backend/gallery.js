let filters = document.querySelector(".filters");
let gallery = document.querySelector(".gallery");
let currentFilterButton = null;
const token = window.localStorage.getItem("token");
console.log(token);

const responseWorks = await fetch("http://localhost:5678/api/works");
const works = await responseWorks.json();

const responseCategories = await fetch("http://localhost:5678/api/categories");
const categories = await responseCategories.json();

generateWorks(works);
generateCategories();

function generateWorks(workList) {
    gallery.innerHTML = "";
    workList.forEach(work => {
        gallery.innerHTML += `
            <figure>
		        <img src="${work.imageUrl}" alt="${work.title}">
		        <figcaption>${work.title}</figcaption>
	        </figure>
        `;
    });
}

async function generateCategories() {
    filters.innerHTML = "";
    createFilterButton("Tous", "selected_filter");
    categories.forEach(category => {
        createFilterButton(category.name, "unselected_filter")
    });

    currentFilterButton = document.querySelector(".filters .selected_filter");
}

function createFilterButton(categoryName, selectionClass) {
    let button = document.createElement("button");
    button.classList.add("filter");
    button.classList.add(`${selectionClass}`);
    button.textContent = `${categoryName}`;

    button.addEventListener("click", () => {
        const filteredWorks = works.filter((work) => {
            return work.category.name === categoryName || categoryName === "Tous";
        });
        generateWorks(filteredWorks);
        button.classList.remove("unselected_filter");
        button.classList.add("selected_filter");
        currentFilterButton.classList.remove("selected_filter");
        currentFilterButton.classList.add("unselected_filter");
        currentFilterButton = button;
    });

    filters.appendChild(button);
}