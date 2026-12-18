// LNLenost Website - Interactive Scripts

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const theID = this.getAttribute("href").substring(1);
        const targetEl = document.getElementById(theID);

        if (targetEl) {
            e.preventDefault();
            const headerOffset = 80; // Account for fixed header/nav
            const elementPosition = targetEl.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });

            // Update URL hash without jumping
            history.pushState(null, null, '#' + theID);
        }
    });
});

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else if (href.startsWith('#') && window.location.hash === href) {
            link.classList.add('active');
        }
    });

    // Add scroll reveal animation for cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe project cards, skill categories, stat cards, etc.
    document.querySelectorAll('.project-card, .skill-category, .stat-card, .about-item, .focus-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Stagger animation delay for grid items
    document.querySelectorAll('.project-grid .project-card, .skills-grid .skill-category, .stats-grid .stat-card, .about-grid .about-item, .focus-grid .focus-card').forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index * 80, 400)}ms`;
    });
});

// Dynamic year in footer
document.addEventListener('DOMContentLoaded', () => {
    const yearElements = document.querySelectorAll('footer p:first-of-type');
    yearElements.forEach(el => {
        const text = el.textContent;
        if (text.includes('2025')) {
            el.innerHTML = text.replace('2025', new Date().getFullYear().toString());
        }
    });
});

// Contact via GitHub profile

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // ESC to close any potential modals (future-proofing)
    if (e.key === 'Escape') {
        // Close modals, etc.
    }
});

// Performance: lazy load images (if any added later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}