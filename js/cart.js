/**
 * ============================================
 * SHOPPING CART MODULE
 * ============================================
 * This file handles all shopping cart functionality:
 * - Adding items to cart
 * - Removing items from cart
 * - Updating item quantities
 * - Getting cart items
 * - Calculating cart totals
 * 
 * All cart data is stored in localStorage
 */

// Storage key for cart in localStorage
const STORAGE_KEY_CART = 'bookstore_cart';

/**
 * Get all items in the cart from localStorage
 * @returns {Array} Array of cart items, each with id and quantity
 */
function getCart() {
    const cartJson = localStorage.getItem(STORAGE_KEY_CART);
    return cartJson ? JSON.parse(cartJson) : [];
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Array of cart items to save
 */
function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cart));
}

/**
 * Add a book to the cart
 * If the book already exists in cart, increase its quantity
 * @param {number} bookId - The ID of the book to add
 * @returns {boolean} True if item was added successfully
 */
function addToCart(bookId) {
    const cart = getCart();
    
    // Check if book already exists in cart
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        // If exists, increase quantity
        existingItem.quantity += 1;
    } else {
        // If new, add to cart with quantity 1
        cart.push({
            id: bookId,
            quantity: 1
        });
    }
    
    // Save updated cart
    saveCart(cart);
    return true;
}

/**
 * Remove an item from the cart
 * @param {number} bookId - The ID of the book to remove
 */
function removeItemFromCart(bookId) {
    const cart = getCart();
    
    // Filter out the item with matching id
    const updatedCart = cart.filter(item => item.id !== bookId);
    
    // Save updated cart
    saveCart(updatedCart);
}

/**
 * Update the quantity of an item in the cart
 * @param {number} bookId - The ID of the book
 * @param {number} quantity - New quantity (must be > 0)
 */
function updateCartQuantity(bookId, quantity) {
    if (quantity <= 0) {
        // If quantity is 0 or less, remove item
        removeItemFromCart(bookId);
        return;
    }
    
    const cart = getCart();
    const item = cart.find(item => item.id === bookId);
    
    if (item) {
        item.quantity = quantity;
        saveCart(cart);
    }
}

/**
 * Get the total number of items in the cart
 * (Sum of all quantities)
 * @returns {number} Total number of items
 */
function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Get the total price of all items in the cart
 * @param {Array} booksData - Array of all books (needed to get prices)
 * @returns {number} Total price
 */
function getCartTotal(booksData) {
    const cart = getCart();
    let total = 0;
    
    cart.forEach(item => {
        const book = booksData.find(b => b.id === item.id);
        if (book) {
            total += book.price * item.quantity;
        }
    });
    
    return total;
}

/**
 * Clear all items from the cart
 */
function clearCart() {
    localStorage.removeItem(STORAGE_KEY_CART);
}

/**
 * Check if a book is already in the cart
 * @param {number} bookId - The ID of the book to check
 * @returns {boolean} True if book is in cart
 */
function isInCart(bookId) {
    const cart = getCart();
    return cart.some(item => item.id === bookId);
}


