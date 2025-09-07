// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('nav ul li a');

    for (const link of links) {
        link.addEventListener('click', smoothScroll);
    }

    function smoothScroll(event) {
        event.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70, // Adjust for fixed header height
                behavior: 'smooth'
            });
        }
    }
});

// Example: Show alert for today's special when button clicked
document.addEventListener('DOMContentLoaded', () => {
    const specialBtn = document.getElementById('special-btn');
    if (specialBtn) {
        specialBtn.addEventListener('click', () => {
            alert("Today's Special: Pumpkin Spice Latte!");
        });
    }
});
