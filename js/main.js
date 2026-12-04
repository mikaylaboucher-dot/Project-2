// Read More Toggle
// Hidden Attribute found here: https://stackoverflow.com/questions/49836397/how-do-you-add-remove-hidden-in-p-hidden-with-javascript
// Hidden Attribute is needed because "hidden"(which is a boolean attribute) is used in detail.html so we need to toggle that instead of "d-none".
// Resolving TypeErrors; Source: https://tutorialreference.com/javascript/examples/faq/javascript-error-typeerror-addeventlistener-is-not-a-function

// Read More Toggle Button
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

// Dark mode does not need an if statement as a safeguard because it is present in all three pages

const darkModeButton = document.querySelector('#darkModeButton');   

// This sets the entire browser on light mode when the page loads
// window source (BOM): https://www.w3schools.com/js/js_window.asp
// load source: https://www.w3schools.com/jsref/event_onload.asp  
window.addEventListener("load", () => {
    document.documentElement.setAttribute("data-bs-theme", "light");
}); 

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

// Filter
let activeCategory = "All";    
let query = "";                 

const count = document.querySelector("#resultCount");   
const filters = document.querySelector("#filterButtons");   

// typeof identifies the type of the variable; source: https://www.w3schools.com/js/js_typeof.asp
// function to render cards into index.html
function renderClasses(x){
    if (!classList || typeof classes === "undefined") return;
    if(x.length === 0) {    
        classList.innerHTML = "<p>No Results.</p>";
    }else{
        classList.innerHTML = x.map(populateCards).join(""); 
    }
    if (count){ 
        count.textContent = `Showing ${x.length} of ${classes.length} classes`;
    }
    
};

// Update Function for filters
function update(){
    if (typeof classes === "undefined") return; 
    // Shown Cards
    const shown = classes.filter(t =>           
    (activeCategory === "All" || t.category === activeCategory) &&
    t.title.toLowerCase().includes(query)       
    );
    renderClasses(shown);                       
};

// Makes sure the page is populated with cards when the page loads, and not just when the user clicks a filter button or types in the search bar. The cards do not populate the page without this safeguard.
if (classList && typeof classes !== "undefined") {
    update();
};

// Filter Buttons -- makes sure the filter is applied when buttons are clicked
if (filters){       
    const filterButtons = filters.querySelectorAll("button");   
    filterButtons.forEach(button => {           
        button.addEventListener("click", () => {   
            activeCategory = button.dataset.category;   
            filterButtons.forEach(b => {
                const isActive = b === button;
                b.classList.toggle("is-active", isActive);
                b.classList.toggle("btn-solid", isActive);  // toggle btn-solid theme when isActive is true (button clicked)
                b.classList.toggle("btn-subtle", !isActive);  // toggle btn-subtle theme when isActive is false (button not clicked)
                b.setAttribute("aria-pressed", isActive);
            });
            update();
        });
    });
};

// Search Bar
const searchInput = document.querySelector("#searchClasses");

// if searchInput added to separate the event listener from other event listeners and avoid type errors
if (searchInput) {
    searchInput.addEventListener("input", (event) => {
    query = event.target.value.toLowerCase();
    update();
    });
}


// Save Counter

const saved = [];
const savedButtons = document.querySelector("#savedCount");

// if savedButtons and saved !== null and classList added to separate the event listener from other event listeners and avoid type errors
// classList has to be true for the event listener to work because the buttons are in the classList; if the program runs on a page without the buttons, it runs into a type error.
if (savedButtons && saved !== null && classList) {
    classList.addEventListener("click", event => {
        const button = event.target.closest(".save-btn"); 
        if (!button) return;
        
        const classId = Number(button.dataset.id); 
        const isSaved = button.classList.toggle("is-saved"); 

        button.textContent = isSaved ? "Saved" : "Save"; 

        if (isSaved){
            saved.push(classId);
        } else {
            saved.splice(saved.indexOf(classId), 1); 
        }
        
        savedButtons.textContent = saved.length;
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
