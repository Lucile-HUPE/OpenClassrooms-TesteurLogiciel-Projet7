
let gallery = document.querySelector(".gallery");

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

fetchWorks();