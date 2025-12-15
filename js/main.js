/**
 * ============================================
 * MAIN UTILITY FUNCTIONS
 * ============================================
 * This file contains common utility functions used across the website:
 * - Navigation bar updates
 * - Cart count updates
 * - Notification system
 * - Mobile menu toggle
 */

/**
 * Update the navigation bar based on login status
 * Shows/hides login/logout buttons appropriately
 */
function updateNavAuth() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginBtn && signupBtn && logoutBtn) {
        if (isLoggedIn()) {
            // User is logged in - show logout, hide login/signup
            loginBtn.style.display = 'none';
            signupBtn.style.display = 'none';
            logoutBtn.style.display = 'inline-block';
            
            // Add logout functionality
            logoutBtn.onclick = function(e) {
                e.preventDefault();
                logout();
                showNotification('Logged out successfully');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            };
        } else {
            // User is not logged in - show login/signup, hide logout
            loginBtn.style.display = 'inline-block';
            signupBtn.style.display = 'inline-block';
            logoutBtn.style.display = 'none';
        }
    }
}

/**
 * Update the cart count badge in the navigation bar
 * Gets the total number of items in cart and displays it
 */
function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        const count = getCartItemCount();
        cartCountElement.textContent = count;
        
        // Hide badge if cart is empty
        if (count === 0) {
            cartCountElement.style.display = 'none';
        } else {
            cartCountElement.style.display = 'flex';
        }
    }
}

/**
 * Show a notification message to the user
 * Creates a temporary notification that appears in the top-right corner
 * @param {string} message - The message to display
 * @param {string} type - Type of notification: 'success', 'error', or default
 * @param {number} duration - How long to show the notification (in milliseconds)
 */
function showNotification(message, type = 'success', duration = 3000) {
    // Remove any existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after duration
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, duration);
}

/**
 * Generate star rating HTML
 * @param {number} rating - Rating value (0-5)
 * @returns {string} HTML string for star rating
 */
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHTML = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<span class="stars">★</span>';
    }
    
    // Half star
    if (hasHalfStar) {
        starsHTML += '<span class="stars" style="opacity: 0.5">★</span>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<span class="stars" style="opacity: 0.2">★</span>';
    }
    
    return starsHTML;
}

/**
 * Format price with discount display (in Indian Rupees)
 * @param {number} price - Current price in rupees
 * @param {number} originalPrice - Original price in rupees (optional)
 * @returns {string} HTML string for price display
 */
function formatPrice(price, originalPrice = null) {
    // Format number with Indian number system (commas)
    const formatINR = (amount) => {
        return amount.toLocaleString('en-IN');
    };
    
    if (originalPrice && originalPrice > price) {
        const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
        return `
            <span class="price-old">₹${formatINR(originalPrice)}</span>
            <span class="book-price">₹${formatINR(price)}</span>
            <span class="price-discount">-${discount}%</span>
        `;
    }
    return `<span class="book-price">₹${formatINR(price)}</span>`;
}

/**
 * Initialize scroll animations
 * Adds fade-in-up animation to elements as they come into view
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with fade-in-up class
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Add navbar scroll effect
 * Changes navbar style when user scrolls
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Initialize mobile menu toggle
 * Handles the hamburger menu for mobile devices
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = hamburger.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link, .btn-login, .btn-signup, .cart-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

/**
 * Add slide out animation for notifications
 * This is added dynamically to the page's style
 */
function addNotificationAnimations() {
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize mobile menu and animations when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    addNotificationAnimations();
    initScrollAnimations();
    initNavbarScroll();
});


