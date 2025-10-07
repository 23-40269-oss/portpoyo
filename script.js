// Minimal JS for interactivity (example: contact alert)
document.addEventListener('DOMContentLoaded', function() {
    const contactLink = document.querySelector('.links a:last-child');
    if (contactLink) {
        contactLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Contact me at: mark.owen@email.com');
        });
    }
});
