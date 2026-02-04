// ================================================
// USWA SALEEM PORTFOLIO - SCRIPT.JS
// Enhanced for Mobile & Desktop
// ================================================

// ================================================
// DARK MODE FUNCTIONALITY
// ================================================

// Initialize theme on page load
(function initializeTheme() {
    // Check for saved theme preference or default to 'light'
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
    } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
    }
})();

/**
 * Toggle between dark and light mode
 */
function toggleDarkMode() {
    const html = document.documentElement;
    const btn = document.querySelector('.theme-toggle-btn');
    
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        html.classList.add('light');
        localStorage.theme = 'light';
    } else {
        html.classList.add('dark');
        html.classList.remove('light');
        localStorage.theme = 'dark';
    }
    
    // Add pulse effect
    if (btn) {
        btn.classList.add('pulse');
        setTimeout(() => {
            btn.classList.remove('pulse');
        }, 2000);
    }
    
    // Add a small haptic feedback for mobile (if supported)
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

// ================================================
// SMOOTH SCROLL NAVIGATION
// ================================================

/**
 * Scroll to a specific section and update navigation state
 * @param {string} id - The ID of the section to scroll to
 */
function scrollToSection(id) {
    const element = document.getElementById(id);
    
    if (element) {
        // Calculate offset for mobile header
        const isMobile = window.innerWidth < 768;
        const offset = isMobile ? 80 : 100;
        
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        // Smooth scroll to the section
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
        
        // Update navigation active states
        updateActiveNavItem(id);
    }
}

/**
 * Update the active state of navigation items
 * @param {string} activeId - The ID of the active section
 */
function updateActiveNavItem(activeId) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
    });
    
    // Add active class to the clicked nav item
    const activeNavItem = Array.from(document.querySelectorAll('.nav-item'))
        .find(el => el.textContent.toLowerCase().trim() === activeId);
    
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
}

// ================================================
// SCROLL SPY - Auto-update navigation on scroll
// ================================================

/**
 * Observe sections and update navigation based on scroll position
 */
function initializeScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-item');
    
    if (sections.length === 0 || navItems.length === 0) return;
    
    // Create an Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                // Update active navigation item
                navItems.forEach(item => {
                    item.classList.remove('active');
                    const itemText = item.textContent.toLowerCase().trim();
                    if (itemText === sectionId) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ================================================
// PAGE LOAD ANIMATIONS
// ================================================

/**
 * Add entrance animations to elements when page loads
 */
function initializeAnimations() {
    // Ensure animations start properly on page load
    const animatedElements = document.querySelectorAll('.animate-pop');
    
    // Trigger reflow to ensure animations play
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        setTimeout(() => {
            el.style.opacity = '';
        }, 10);
    });
}

// ================================================
// MOBILE MENU ENHANCEMENTS
// ================================================

/**
 * Handle touch events for better mobile experience
 */
function initializeMobileEnhancements() {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    if (isMobile) {
        // Add touch-friendly classes
        document.body.classList.add('touch-device');
        
        // Prevent default touch behavior on navigation items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('touchstart', function() {
                this.style.opacity = '0.7';
            }, { passive: true });
            
            item.addEventListener('touchend', function() {
                this.style.opacity = '1';
            }, { passive: true });
        });
        
        // Add touch feedback for theme toggle button
        const themeBtn = document.querySelector('.theme-toggle-btn');
        if (themeBtn) {
            themeBtn.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
            }, { passive: true });
            
            themeBtn.addEventListener('touchend', function() {
                this.style.transform = '';
            }, { passive: true });
        }
    }
}

// ================================================
// VIEWPORT HEIGHT FIX FOR MOBILE
// ================================================

/**
 * Fix for mobile viewport height issues
 */
function setViewportHeight() {
    // Set CSS variable for true viewport height
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

// ================================================
// UTILITY FUNCTIONS
// ================================================

/**
 * Debounce function to limit the rate of function execution
 * @param {Function} func - The function to debounce
 * @param {number} wait - The delay in milliseconds
 * @returns {Function} - The debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function to limit function execution rate
 * @param {Function} func - The function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - The throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ================================================
// EVENT LISTENERS
// ================================================

// Initialize everything when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeScrollSpy();
    initializeAnimations();
    initializeMobileEnhancements();
    setViewportHeight();
    
    // Add pulse animation to theme toggle button on first load
    const themeBtn = document.querySelector('.theme-toggle-btn');
    if (themeBtn) {
        setTimeout(() => {
            themeBtn.classList.add('pulse');
            setTimeout(() => {
                themeBtn.classList.remove('pulse');
            }, 2000);
        }, 1000);
    }
    
    console.log('✅ Portfolio loaded successfully');
});

// Handle window resize events
window.addEventListener('resize', debounce(() => {
    setViewportHeight();
}, 250));

// Handle orientation change on mobile
window.addEventListener('orientationchange', () => {
    setTimeout(setViewportHeight, 100);
});

// ================================================
// ACCESSIBILITY ENHANCEMENTS
// ================================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        const activeElement = document.activeElement;
        
        if (activeElement && activeElement.classList.contains('nav-item')) {
            e.preventDefault();
            activeElement.click();
        }
        
        // Dark mode toggle with keyboard
        if (activeElement && activeElement.classList.contains('theme-toggle-btn')) {
            e.preventDefault();
            toggleDarkMode();
        }
    }
});

// Add focus visibility for keyboard navigation
document.addEventListener('keyup', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ================================================
// PERFORMANCE MONITORING (Optional)
// ================================================

// Log page performance metrics
window.addEventListener('load', () => {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`📊 Page load time: ${pageLoadTime}ms`);
    }
});

// ================================================
// CONSOLE BRANDING
// ================================================

console.log('%c👋 Welcome to Uswa Saleem\'s Portfolio!', 
    'color: #0ea5e9; font-size: 20px; font-weight: bold; font-family: "Space Grotesk", sans-serif;');
console.log('%c🎨 Designed with modern glassmorphism & responsive layout', 
    'color: #64748b; font-size: 14px;');
console.log('%c✨ Built with HTML, CSS, and JavaScript', 
    'color: #38bdf8; font-size: 12px;');

// ================================================
// EXTERNAL LINK HANDLING
// ================================================

// Add target="_blank" and rel attributes to external links
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href^="http"]');
    links.forEach(link => {
        if (!link.hasAttribute('target')) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
});

// ================================================
// PRELOAD CRITICAL RESOURCES
// ================================================

// Preload Google Fonts for better performance
const fontPreload = document.createElement('link');
fontPreload.rel = 'preload';
fontPreload.as = 'style';
fontPreload.href = 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&family=Space+Grotesk:wght@300;500;700&display=swap';
document.head.appendChild(fontPreload);
