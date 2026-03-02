// ===== MAIN.JS - GLOBAL FUNCTIONS =====

// Navigation Functions
function toggleMenu() {
    document.getElementById('mobMenu').classList.toggle('open');
}

function closeMob() {
    document.getElementById('mobMenu').classList.remove('open');
}

// Page Navigation
function navigateTo(page) {
    window.location.href = page + '.html';
}

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', function() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const pageName = currentPage.replace('.html', '');
    
    // Set active class on nav links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
        if (linkPage === pageName || (pageName === 'index' && linkPage === 'home')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Scroll effect for navbar
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 10);
        }
    });
});

// Filter function for blog and calendar
function setFilter(btn) {
    const container = btn.closest('.cal-filter, .blog-filters');
    if (container) {
        container.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
}