
//
// Function: welcomeAlert
// Purpose: Simple user interaction demonstration
//
function welcomeAlert() {
    alert("Welcome to my Web Development Finals Project!");
}

//
// Event Listener: Form Submission Handling
// Logic: Prevents the default browser refresh to handle data locally.
//
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (event) {
    // 1. Preventing the default HTTP POST/GET behavior
    event.preventDefault();

    // 2. Simulating succsessful data processing
    alert("Data transmitted succsessfully. Validation complete.");

    // 3. Form state reset
    this.reset();
});