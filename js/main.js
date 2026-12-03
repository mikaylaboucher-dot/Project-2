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

// Save Counter

const saved = [];
const savedButtons = document.querySelector("#savedCount");

classList.addEventListener("click", event => {
    const button = event.target.closest(".save-btn"); // checks if element is a .save-btn (.save-btn is assigned in the populateCards function)
    if (!button) return; // if not a .save-btn, exit function
    
    const classId = Number(button.dataset.id); // gets the id of the class from the button's data-id attribute
    const isSaved = button.classList.toggle("is-saved"); // toggles the is-saved class on the button

    button.textContent = isSaved ? "Saved" : "Save"; // changes the button text based on whether the class is saved or not

    if (isSaved){
        saved.push(classId); // adds the class id to the saved array if it is saved
    } else {
        saved.splice(saved.indexOf(classId), 1); // removes the class id from the saved array if it is unsaved
    }
    
    savedButtons.textContent = saved.length; // updates the saved count in the navbar

});