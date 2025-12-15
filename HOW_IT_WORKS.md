# How BookHaven Website Works

## Simple Explanation

This document explains how the BookHaven online bookstore website works in simple, easy-to-understand language.

---

## 🏠 Home Page

When you first visit the website, you see:

1. **Navigation Bar** - Top of the page with:
   - BookHaven logo
   - Menu links (Home, Shop, About)
   - Shopping cart icon (shows number of items)
   - Login/Signup buttons

2. **Hero Section** - Large banner with:
   - Welcome message
   - "Browse Books" button

3. **Featured Books** - Shows 6 popular books in a grid

4. **Categories** - 6 category cards you can click:
   - Fiction, Science, History, Self-Help, Art & Design, Business
   - Each shows how many books are in that category
   - Clicking takes you to Shop page with that category filtered

---

## 🛍️ Shop Page

The shop page shows all available books:

1. **Search Bar** - Type to search by book title or author name
2. **Category Filter** - Dropdown to filter by category
3. **Book Grid** - All books displayed in cards showing:
   - Book cover image
   - Book title
   - Author name
   - Category
   - Star rating
   - Price in ₹ (Indian Rupees)
   - "Add to Cart" button

**How to Use:**
- Type in search bar to find specific books
- Select category from dropdown to see books in that category
- Click "Quick View" to see book details
- Click "Add to Cart" to add book to your cart

---

## 🛒 Shopping Cart

**Important:** You must be logged in to use the cart!

1. **View Cart** - Click cart icon in navigation
2. **Cart Items** - Shows all books you added:
   - Book image and details
   - Price per book
   - Quantity controls (+ and - buttons)
   - Total price for that item
   - Remove button

3. **Order Summary** - Right side shows:
   - Subtotal (sum of all items)
   - Shipping (Free)
   - Total amount

4. **Actions:**
   - Increase/decrease quantity
   - Remove items
   - Proceed to checkout (demo)

---

## 👤 User Account

### Sign Up (Create Account)

1. Click "Sign Up" button
2. Fill the form:
   - Full Name
   - Email Address
   - Password (at least 6 characters)
   - Confirm Password
3. Click "Sign Up"
4. Account is created and saved in browser
5. You'll be redirected to login page

### Login

1. Click "Login" button
2. Enter:
   - Email address
   - Password
3. Click "Login"
4. If correct, you're logged in
5. Navigation bar changes to show "Logout" button

### Demo Account

You can use this account to test:
- **Email:** demo@bookstore.com
- **Password:** demo123

### Logout

1. Click "Logout" button
2. You're logged out
3. Cart access is restricted again

---

## 🔒 How Protection Works

### Without Login:
- ✅ You CAN browse books
- ✅ You CAN search and filter
- ✅ You CAN view book details
- ❌ You CANNOT add to cart
- ❌ You CANNOT view cart

### With Login:
- ✅ Everything above PLUS
- ✅ You CAN add to cart
- ✅ You CAN view and manage cart
- ✅ You CAN checkout

**What Happens:**
- If you try to add to cart without login:
  - A message appears: "Please login to add items to cart"
  - You're automatically redirected to login page
  - After login, you can add items

---

## 💾 How Data is Stored

The website uses **Browser localStorage** to save data:

1. **User Accounts** - Saved in browser storage
2. **Login Status** - Remembers if you're logged in
3. **Shopping Cart** - Saves your cart items

**Important Notes:**
- Data is saved in YOUR browser only
- If you clear browser data, everything is lost
- Data doesn't sync across devices
- This is for demo/learning purposes only

---

## 🎨 Features

### Search Functionality
- Type in search bar
- Searches book titles and author names
- Results update instantly

### Category Filtering
- Select category from dropdown
- Only books in that category are shown
- Can combine with search

### Book Details
- Click "Quick View" on any book
- Modal popup shows:
  - Large book image
  - Full description
  - Rating and reviews
  - Price with discount (if any)
  - Add to Cart button

### Responsive Design
- Works on desktop computers
- Works on tablets
- Works on mobile phones
- Layout adjusts automatically

---

## 📱 How to Use on Mobile

1. **Navigation** - Click hamburger menu (☰) to open menu
2. **Browse** - Scroll to see all books
3. **Search** - Tap search bar to type
4. **Add to Cart** - Tap "Add to Cart" button
5. **View Cart** - Tap cart icon in navigation

---

## 🔄 Page Flow

```
Home Page
    ↓
Browse Books (No login needed)
    ↓
Click "Add to Cart"
    ↓
Redirected to Login (if not logged in)
    ↓
Login or Sign Up
    ↓
Add to Cart (Now works!)
    ↓
View Cart
    ↓
Manage Items
    ↓
Checkout
```

---

## 💡 Tips

1. **Search Tips:**
   - Search by book title: "Gatsby"
   - Search by author: "Fitzgerald"
   - Search is case-insensitive

2. **Category Tips:**
   - Click category card on home page
   - Or use dropdown on shop page
   - Shows only books in that category

3. **Cart Tips:**
   - Cart persists even if you close browser
   - Can add multiple copies of same book
   - Update quantities anytime
   - Remove items you don't want

4. **Account Tips:**
   - Use demo account to test quickly
   - Create your own account to save preferences
   - Logout when done (optional)

---

## ❓ Common Questions

**Q: Why can't I add to cart?**  
A: You need to login first. Click "Login" and use demo account or create new one.

**Q: Where is my data saved?**  
A: In your browser's localStorage. It stays until you clear browser data.

**Q: Can I use this on my phone?**  
A: Yes! The website is fully responsive and works on all devices.

**Q: How do I search for books?**  
A: Type in the search bar on shop page. It searches titles and authors.

**Q: Can I filter by category?**  
A: Yes! Use the category dropdown on shop page or click category cards on home page.

**Q: What happens when I checkout?**  
A: This is a demo project, so no real order is placed. A success message appears.

---

## 🎯 Quick Start Guide

1. **Visit Website** - Open index.html in browser
2. **Browse Books** - Go to Shop page
3. **Try to Add to Cart** - Click "Add to Cart" on any book
4. **Login** - Use demo account: demo@bookstore.com / demo123
5. **Add Books** - Now you can add books to cart
6. **View Cart** - Click cart icon to see your items
7. **Manage Cart** - Update quantities or remove items
8. **Checkout** - Click "Proceed to Checkout" (demo)

---

## 📝 Summary

BookHaven is a simple, easy-to-use online bookstore where you can:
- Browse books without login
- Search and filter books
- Create account and login
- Add books to cart (after login)
- Manage your shopping cart
- Checkout (demo)

Everything is stored in your browser, so it's perfect for learning how e-commerce websites work!

---

**Enjoy Shopping at BookHaven! 📚**

