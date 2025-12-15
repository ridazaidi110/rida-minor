/**
 * ============================================
 * PROTECTION MODULE
 * ============================================
 * This file handles protection of routes and actions
 * that require user authentication.
 * 
 * Functions:
 * - Protect cart page (redirect if not logged in)
 * - Protect add to cart action (show alert if not logged in)
 * - Store previous page for redirect after login
 */

/**
 * Protect the cart page
 * If user is not logged in, redirect to login page
 * Also stores the current page URL so user can be redirected back after login
 */
function protectCartPage() {
    if (!isLoggedIn()) {
        // Store current page for redirect after login
        sessionStorage.setItem('previousPage', window.location.href);
        alert('Please login to view your cart');
        window.location.href = 'login.html';
    }
}

/**
 * Protect add to cart action
 * If user is not logged in, show alert and redirect to login
 * @param {Function} callback - Optional callback function to execute if user is logged in
 */
function protectAddToCart(callback) {
    if (!isLoggedIn()) {
        // Store current page for redirect after login
        sessionStorage.setItem('previousPage', window.location.href);
        alert('Please login to add items to cart');
        window.location.href = 'login.html';
        return false;
    }
    
    // If logged in and callback provided, execute it
    if (callback && typeof callback === 'function') {
        callback();
    }
    
    return true;
}

/**
 * Check if user can access cart-related features
 * Used to enable/disable cart buttons and links
 * @returns {boolean} True if user can access cart features
 */
function canAccessCart() {
    return isLoggedIn();
}

/**
 * Store the previous page URL before navigating to login
 * This allows us to redirect user back after successful login
 */
function storePreviousPage() {
    // Only store if not already on login/signup page
    const currentPage = window.location.pathname;
    if (!currentPage.includes('login.html') && !currentPage.includes('signup.html')) {
        sessionStorage.setItem('previousPage', window.location.href);
    }
}


