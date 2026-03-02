// ===== HOME.JS =====

document.addEventListener('DOMContentLoaded', function() {
    // Any home page specific functionality
    console.log('Home page loaded');
    
    // Animate stats on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeUp 0.8s forwards';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.h-stat, .i-num-card').forEach(el => {
        observer.observe(el);
    });
});