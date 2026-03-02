// ===== PROGRAMS.JS =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('Programs page loaded');
    
    // Animate program cards on scroll
    const programCards = document.querySelectorAll('.program-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    programCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        cardObserver.observe(card);
    });
    
    // Animate step items
    const stepItems = document.querySelectorAll('.step-item');
    
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });
    
    stepItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        stepObserver.observe(item);
    });
});

// Filter programs by category
function filterPrograms(category) {
    // Update active tab
    const tabs = document.querySelectorAll('.category-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter programs
    const programs = document.querySelectorAll('.program-card');
    
    programs.forEach(program => {
        if (category === 'all') {
            program.style.display = 'block';
        } else {
            if (program.dataset.category === category) {
                program.style.display = 'block';
            } else {
                program.style.display = 'none';
            }
        }
    });
    
    // Re-animate visible programs
    setTimeout(() => {
        const visiblePrograms = document.querySelectorAll('.program-card[style="display: block"], .program-card:not([style])');
        visiblePrograms.forEach((program, index) => {
            program.style.opacity = '0';
            program.style.transform = 'translateY(30px)';
            setTimeout(() => {
                program.style.opacity = '1';
                program.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
}

// Toggle FAQ answers
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    faqItem.classList.toggle('active');
    
    // Update toggle icon
    const toggle = element.querySelector('.faq-toggle');
    if (faqItem.classList.contains('active')) {
        toggle.textContent = '−';
    } else {
        toggle.textContent = '+';
    }
}