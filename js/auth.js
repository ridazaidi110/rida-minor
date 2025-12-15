/**
 * ============================================
 * AUTHENTICATION MODULE
 * ============================================
 * This file handles all authentication-related functionality:
 * - User login
 * - User signup
 * - User logout
 * - Checking login status
 * 
 * All data is stored in localStorage (browser's local storage)
 * This is a frontend-only implementation for demo purposes.
 */

// Storage keys for localStorage
const STORAGE_KEY_USERS = 'bookstore_users';
const STORAGE_KEY_CURRENT_USER = 'bookstore_current_user';
const STORAGE_KEY_IS_LOGGED_IN = 'bookstore_is_logged_in';

/**
 * Initialize default demo user if no users exist
 * This creates a demo account that users can use to test the website
 */
function initializeUsers() {
    const users = getUsers();
    
    // If no users exist, create a demo user
    if (users.length === 0) {
        const demoUser = {
            id: 1,
            name: 'Demo User',
            email: 'demo@bookstore.com',
            password: 'demo123' // In real app, this would be hashed
        };
        users.push(demoUser);
        saveUsers(users);
    }
}

/**
 * Get all registered users from localStorage
 * @returns {Array} Array of user objects
 */
function getUsers() {
    const usersJson = localStorage.getItem(STORAGE_KEY_USERS);
    return usersJson ? JSON.parse(usersJson) : [];
}

/**
 * Save users array to localStorage
 * @param {Array} users - Array of user objects to save
 */
function saveUsers(users) {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
}

/**
 * Sign up a new user
 * @param {string} name - User's full name
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {boolean} True if signup successful, false if email already exists
 */
function signup(name, email, password) {
    // Initialize users if needed
    initializeUsers();
    
    const users = getUsers();
    
    // Check if email already exists
    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
        return false; // Email already registered
    }
    
    // Create new user object
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: name,
        email: email,
        password: password // In real app, this should be hashed
    };
    
    // Add user to array
    users.push(newUser);
    
    // Save to localStorage
    saveUsers(users);
    
    return true; // Signup successful
}

/**
 * Login a user
 * @param {string} email - User's email address
 * @param {string} password - User's password
 * @returns {boolean} True if login successful, false if credentials are invalid
 */
function login(email, password) {
    // Initialize users if needed
    initializeUsers();
    
    const users = getUsers();
    
    // Find user with matching email and password
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Save current user and login status
        localStorage.setItem(STORAGE_KEY_CURRENT_USER, JSON.stringify(user));
        localStorage.setItem(STORAGE_KEY_IS_LOGGED_IN, 'true');
        return true; // Login successful
    }
    
    return false; // Invalid credentials
}

/**
 * Logout the current user
 * Clears all authentication data from localStorage
 */
function logout() {
    localStorage.removeItem(STORAGE_KEY_CURRENT_USER);
    localStorage.setItem(STORAGE_KEY_IS_LOGGED_IN, 'false');
    
    // Optionally clear cart on logout
    // clearCart(); // Uncomment if you want to clear cart on logout
}

/**
 * Check if a user is currently logged in
 * @returns {boolean} True if user is logged in, false otherwise
 */
function isLoggedIn() {
    const isLoggedIn = localStorage.getItem(STORAGE_KEY_IS_LOGGED_IN);
    return isLoggedIn === 'true';
}

/**
 * Get the currently logged in user
 * @returns {Object|null} User object if logged in, null otherwise
 */
function getCurrentUser() {
    if (!isLoggedIn()) {
        return null;
    }
    
    const userJson = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
    return userJson ? JSON.parse(userJson) : null;
}

// Initialize users when this script loads
initializeUsers();


