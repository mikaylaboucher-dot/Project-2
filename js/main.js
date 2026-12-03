// Read More Toggle
// Hidden Attribute found here: https://stackoverflow.com/questions/49836397/how-do-you-add-remove-hidden-in-p-hidden-with-javascript
// Hidden Attribute is needed because "hidden"(which is a boolean attribute) used in detail.html so we need to toggle that instead of "d-none".
// Resolving TypeErrors; Source: https://tutorialreference.com/javascript/examples/faq/javascript-error-typeerror-addeventlistener-is-not-a-function
// Note: The button toggle event listener has to be added before other event listeners or else a TypeError will occur and stop the program because the button is not in the DOM yet.

const readMoreInfo = document.querySelector("#moreDetails");
const readMoreButton = document.querySelector("#readMoreButton");

// if readMoreInfo and readMoreButton added to separate the event listener from other event listeners and avoid type errors
if (readMoreInfo && readMoreButton) {
    readMoreButton.addEventListener("click", () => {
        let readMoreHidden = readMoreInfo.hidden;

        if (readMoreHidden) {
            readMoreInfo.hidden = false;
            readMoreButton.textContent = "Read Less";
        } else {
            readMoreInfo.hidden = true;
            readMoreButton.textContent = "Read More";
        }
    });
}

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

// if classList and typeof classes added to separate the event listener from other event listeners and avoid type errors
// typeof identifies the type of the variable; source: https://www.w3schools.com/js/js_typeof.asp
if (classList && typeof classes !== "undefined") {
    classList.innerHTML = classes.map(populateCards).join("");
}

// Save Counter

const saved = [];
const savedButtons = document.querySelector("#savedCount");

// if savedButtons and saved !== null and classList added to separate the event listener from other event listeners and avoid type errors
// classList has to be true for the event listener to work because the buttons are in the classList; if the program runs on a page without the buttons, it runs into a type error.
if (savedButtons && saved !== null && classList) {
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
}

// Live Character Counter on Contact Page

const characterCount = document.querySelector("#messageCount");
const messageInput = document.querySelector("#message");

// if characterCount and messageInput added to separate the event listener from other event listeners and avoid type errors
if (characterCount && messageInput) {
    messageInput.addEventListener("input", () => {
        const msgLength = messageInput.value.length; //.value reflects the current value; source: https://www.w3schools.com/jsref/prop_text_value.asp
        // maxlength="300" in contact.html limits the number of characters to 300.
        characterCount.textContent = `${msgLength} / 300`; // same format as card populate function (`${}`) to display the character count.
    });
}
