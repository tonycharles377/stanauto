const hamburgerMenu = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.nav-links');

// Toggle the navigation links when the hamburger menu is clicked
hamburgerMenu.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Hide the navigation links when a link is clicked
navLinks.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') {
        navLinks.classList.remove('show');
    }
});