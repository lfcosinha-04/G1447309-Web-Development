/*
  Discover Rio - script.js
  ------------------------------------------------------------
  One JavaScript file is shared by all five pages.
  Each section first checks that the elements it needs exist on the
  current page (for example, the search box only exists on attractions.html).

  Sections:
    1. Mobile navigation (burger menu)      - from the lecturer's Week 3 main.js
    2. Favourites: saving and reading        - uses localStorage
    3. Attractions page: search and filter
    4. Attractions page: show and hide details
    5. Attractions page: add to favourites
    6. Favourites page: display and remove
    7. Contact page: form validation
    8. Simple analytics: page visit counter
*/


/* ============================================================
   1. MOBILE NAVIGATION (BURGER MENU)
   Lecturer's "short version" from Week 3 js/main.js.
   Two lines were added to update aria-expanded and aria-label,
   so screen readers know whether the menu is open or closed.
   ============================================================ */

// Immediately Invoked Function Expression (IIFE)
// Runs the code automatically as soon as the script loads
(() => {

    // Select the burger menu icon from the page
    const burger = document.querySelector('.burger');

    // Select the navigation element
    const nav = document.querySelector('nav');

    // Listen for clicks on the burger menu
    burger.addEventListener('click', () => {

        // Toggle the 'active' class on the navigation menu
        // This shows or hides the mobile menu
        nav.classList.toggle('active');

        // Toggle the 'changeBurger' class on the burger icon
        burger.classList.toggle('changeBurger');

        // NEW: tell screen readers if the menu is open or closed
        const isOpen = nav.classList.contains('active');
        burger.setAttribute('aria-expanded', isOpen);
        burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

// End of the IIFE
})();


/* ============================================================
   2. FAVOURITES: SAVING AND READING
   localStorage can only store text, so the array of favourites is
   turned into text with JSON.stringify() when saving, and back into
   an array with JSON.parse() when reading.
   ============================================================ */

// The name (key) used to store the favourites in localStorage
const FAVOURITES_KEY = 'discoverRioFavourites';

// Returns the array of saved attractions (or an empty array if there are none)
function getFavourites() {
    const savedText = localStorage.getItem(FAVOURITES_KEY);

    if (savedText === null) {
        return [];
    }

    return JSON.parse(savedText);
}

// Saves the array of attractions in localStorage
function saveFavourites(favourites) {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
}

// Returns true if an attraction with this id is already saved
function isFavourite(id) {
    const favourites = getFavourites();

    // some() checks whether at least one item in the array matches
    return favourites.some(item => item.id === id);
}

// Updates every favourites counter on the page (in the navigation and on favourites.html)
function updateFavouritesCounter() {
    const total = getFavourites().length;
    const counters = document.querySelectorAll('.fav-count');

    counters.forEach(counter => {
        counter.textContent = total;
    });
}

// Shows a short message, for example "Ipanema Beach added to your favourites."
function showStatus(text) {
    const statusMessage = document.querySelector('#status-message');

    if (statusMessage) {
        statusMessage.textContent = text;
    }
}

// Update the counter as soon as any page loads
updateFavouritesCounter();


/* ============================================================
   3. ATTRACTIONS PAGE: SEARCH AND FILTER
   ============================================================ */

const searchInput = document.querySelector('#search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const attractionCards = document.querySelectorAll('.attraction');
const noResults = document.querySelector('#no-results');

// The category currently selected ('all' when the page first loads)
let selectedCategory = 'all';

// Shows only the cards that match BOTH the search text and the selected category
function filterAttractions() {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    attractionCards.forEach(card => {
        // All the text inside the card (name, location, description and details)
        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchText);
        const matchesCategory = selectedCategory === 'all' || cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.hidden = false;
            visibleCount++;
        } else {
            card.hidden = true;
        }
    });

    // Show the "No attractions match" message when nothing is visible
    noResults.hidden = visibleCount > 0;
}

if (searchInput) {
    // Filter every time the visitor types in the search box
    searchInput.addEventListener('input', filterAttractions);

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remember the category stored in the button's data-category attribute
            selectedCategory = button.dataset.category;

            // Highlight only the clicked button
            filterButtons.forEach(otherButton => {
                otherButton.classList.remove('active');
                otherButton.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            filterAttractions();
        });
    });
}


/* ============================================================
   4. ATTRACTIONS PAGE: SHOW AND HIDE DETAILS
   ============================================================ */

const detailsButtons = document.querySelectorAll('.details-btn');

detailsButtons.forEach(button => {
    button.addEventListener('click', () => {
        // aria-controls holds the id of the details box that belongs to this button
        const detailsId = button.getAttribute('aria-controls');
        const details = document.getElementById(detailsId);

        if (details.hidden) {
            details.hidden = false;
            button.textContent = 'Hide Details';
            button.setAttribute('aria-expanded', 'true');
        } else {
            details.hidden = true;
            button.textContent = 'View Details';
            button.setAttribute('aria-expanded', 'false');
        }
    });
});


/* ============================================================
   5. ATTRACTIONS PAGE: ADD TO FAVOURITES
   Each "Add to Favourites" button has a data-id that matches the id
   of its card. When clicked, the card's information is read from the
   page and saved. Clicking again removes it.
   ============================================================ */

const favouriteButtons = document.querySelectorAll('.fav-btn');

// Changes the button text and colour depending on whether the attraction is saved
function updateFavouriteButton(button) {
    if (isFavourite(button.dataset.id)) {
        button.textContent = 'Remove from Favourites';
        button.classList.add('saved');
    } else {
        button.textContent = 'Add to Favourites';
        button.classList.remove('saved');
    }
}

favouriteButtons.forEach(button => {
    // Show the correct text when the page loads (for attractions already saved)
    updateFavouriteButton(button);

    button.addEventListener('click', () => {
        const id = button.dataset.id;
        const card = document.getElementById(id);
        const name = card.querySelector('h3').textContent;
        let favourites = getFavourites();

        if (isFavourite(id)) {
            // Keep every attraction except this one
            favourites = favourites.filter(item => item.id !== id);
            showStatus(name + ' removed from your favourites.');
        } else {
            // Read the information from the card and add it to the array
            const image = card.querySelector('img');
            favourites.push({
                id: id,
                name: name,
                category: card.querySelector('.category').textContent,
                location: card.querySelector('.location').textContent,
                image: image.getAttribute('src'),
                alt: image.getAttribute('alt')
            });
            showStatus(name + ' added to your favourites.');
        }

        saveFavourites(favourites);
        updateFavouriteButton(button);
        updateFavouritesCounter();
    });
});


/* ============================================================
   6. FAVOURITES PAGE: DISPLAY AND REMOVE
   ============================================================ */

const favouritesList = document.querySelector('#favourites-list');
const emptyMessage = document.querySelector('#empty-message');

// Builds a card for every saved attraction
function displayFavourites() {
    const favourites = getFavourites();

    // Clear the list before building it again
    favouritesList.innerHTML = '';

    // Show the "You have not saved any attractions" message if the list is empty
    emptyMessage.hidden = favourites.length > 0;

    favourites.forEach(item => {
        favouritesList.innerHTML += `
            <article class="card">
                <img src="${item.image}" width="800" height="600" alt="${item.alt}">
                <div class="card-body">
                    <h3>${item.name}</h3>
                    <p class="card-meta"><span class="category">${item.category}</span> <span class="location">${item.location}</span></p>
                    <div class="card-buttons">
                        <a class="btn btn-secondary" href="attractions.html#${item.id}">View on Attractions page</a>
                        <button type="button" class="btn remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            </article>`;
    });

    // The Remove buttons are new, so their click events are added after they are created
    const removeButtons = document.querySelectorAll('.remove-btn');

    removeButtons.forEach(button => {
        button.addEventListener('click', () => {
            removeFavourite(button.dataset.id);
        });
    });
}

// Removes one attraction, then rebuilds the list and updates the counter
function removeFavourite(id) {
    let favourites = getFavourites();
    const removedItem = favourites.find(item => item.id === id);

    favourites = favourites.filter(item => item.id !== id);
    saveFavourites(favourites);

    displayFavourites();
    updateFavouritesCounter();
    showStatus(removedItem.name + ' removed from your favourites.');
}

if (favouritesList) {
    displayFavourites();
}


/* ============================================================
   7. CONTACT PAGE: FORM VALIDATION
   Based on the Week 4 Session 2 example that uses ev.preventDefault()
   to stop the form from being sent when a field is empty.
   ============================================================ */

const contactForm = document.querySelector('#contact-form');

// Shows an error message under a field and marks the field as invalid
function showError(input, message) {
    const errorText = document.getElementById(input.id + '-error');
    errorText.textContent = message;
    input.setAttribute('aria-invalid', 'true');
}

// Removes the error message from a field
function clearError(input) {
    const errorText = document.getElementById(input.id + '-error');
    errorText.textContent = '';
    input.removeAttribute('aria-invalid');
}

if (contactForm) {
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const messageInput = document.querySelector('#message');
    const formMessage = document.querySelector('#form-message');

    contactForm.addEventListener('submit', function (ev) {
        // Stop the page from reloading or sending the form
        ev.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        let isValid = true;

        // Start with no errors
        clearError(nameInput);
        clearError(emailInput);
        clearError(messageInput);

        // Name: must not be empty
        if (name === '') {
            showError(nameInput, 'Please enter your name.');
            isValid = false;
        }

        // Email: must not be empty and must look like an email address
        if (email === '') {
            showError(emailInput, 'Please enter your email address.');
            isValid = false;
        } else if (!email.includes('@') || !email.includes('.')) {
            showError(emailInput, 'Please enter a valid email address, for example name@example.com.');
            isValid = false;
        }

        // Message: must be at least 10 characters long
        if (message === '') {
            showError(messageInput, 'Please enter a message.');
            isValid = false;
        } else if (message.length < 10) {
            showError(messageInput, 'Your message must be at least 10 characters long.');
            isValid = false;
        }

        if (isValid) {
            formMessage.className = 'success';
            formMessage.textContent = 'Thank you, ' + name + '. Your details are valid. This is a demonstration form, so no message has been sent.';
            contactForm.reset();
        } else {
            formMessage.className = 'form-error';
            formMessage.textContent = 'Please correct the errors in the form.';

            // Move the keyboard focus to the first field with an error
            contactForm.querySelector('[aria-invalid="true"]').focus();
        }
    });
}


/* ============================================================
   8. SIMPLE ANALYTICS: PAGE VISIT COUNTER
   Counts how many times this page has been opened in this browser.
   Each page has its own counter, named after the data-page attribute
   on the <body> tag (for example "visits-home").
   ============================================================ */

const visitCount = document.querySelector('#visit-count');

if (visitCount) {
    const visitKey = 'visits-' + document.body.dataset.page;

    // Number() turns the saved text into a number; || 0 is used when nothing is saved yet
    let visits = Number(localStorage.getItem(visitKey)) || 0;
    visits++;

    localStorage.setItem(visitKey, visits);
    visitCount.textContent = visits;
}
