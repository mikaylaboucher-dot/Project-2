// Dark Mode Toggle

const darkModeButton = document.querySelector('#darkModeButton');

darkModeButton.addEventListener('click', () => {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    darkModeButton.textContent = goDark ? "Light Mode" : "Dark Mode";
    darkModeButton.setAttribute("aria-pressed", goDark);

});

// Populate Cards

function populateCards(t) {
    return `
    <div class="col-12 md:col-6 lg:col-4">
        <div class="card h-100">
            <div class="card-body d-flex flex-column">
                <h3 class="card-title">${t.title}</h3>
                <img src="${t.image}" alt="${t.title}">
                <p>${t.category} · ${t.level}</p>
                <p>${t.description}</p>
                <p>Class Duration: ${t.duration}</p>
                <button type="button" class="btn-solid theme-primary mt-auto save-btn"
                data-id="${t.id}" aria-pressed="false">Save</button>
            </div>
        </div>
    </div>`;
};

const classList= document.querySelector("#classCards");
classList.innerHTML = classes.map(populateCards).join("");