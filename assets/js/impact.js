// ===== IMPACT.JS =====

document.addEventListener('DOMContentLoaded', function() {
    console.log('Impact page loaded');
    
    // Animate stat cards on scroll
    const statCards = document.querySelectorAll('.stat-card');
    
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    
                    // Animate numbers counting up
                    const numberElement = entry.target.querySelector('.stat-number');
                    const targetNumber = parseInt(numberElement.textContent.replace(/[^0-9]/g, ''));
                    animateNumber(numberElement, targetNumber);
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });
    
    statCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        statObserver.observe(card);
    });
    
    // Animate story cards
    const storyCards = document.querySelectorAll('.story-card');
    
    const storyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });
    
    storyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        storyObserver.observe(card);
    });
    
    // Animate map stats
    const mapStats = document.querySelectorAll('.map-stat-item');
    
    const mapObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });
    
    mapStats.forEach(stat => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(20px)';
        stat.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        mapObserver.observe(stat);
    });
    
    // Animate report cards
    const reportCards = document.querySelectorAll('.report-card');
    
    const reportObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });
    
    reportCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        reportObserver.observe(card);
    });
});

// Animate number counting up
function animateNumber(element, target) {
    const currentText = element.textContent;
    const prefix = currentText.replace(/[0-9,.]/g, '');
    const suffix = currentText.replace(/[^0-9,.]/g, '').includes('.') ? '' : '';
    
    let current = 0;
    const increment = target / 50; // Count up over 50 steps
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = prefix + target.toLocaleString() + suffix;
            clearInterval(timer);
        } else {
            element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
        }
    }, 30);
}

// Video play function (placeholder - would integrate with actual video player)
function playVideo(videoId) {
    // This would open a video modal or YouTube embed
    alert('Video player would open here. In production, this would play a testimonial video.');
    // Example implementation:
    // window.open(`https://youtube.com/watch?v=${videoId}`, '_blank');
}

// Filter partners (optional - could add search/filter functionality)
function filterPartners(category) {
    // Implementation for filtering partners by category
    console.log('Filtering partners by:', category);
}