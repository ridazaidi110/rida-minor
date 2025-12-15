/**
 * ============================================
 * BOOK DATA - STATIC DUMMY DATA
 * ============================================
 * This file contains all the book data for the bookstore.
 * In a real application, this would come from a database or API.
 */

// Array of book objects with all necessary information
const booksData = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        price: 499,
        originalPrice: 699,
        rating: 4.5,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop&q=80",
        description: "A classic American novel set in the Jazz Age, following the mysterious millionaire Jay Gatsby and his obsession with Daisy Buchanan. A tale of love, wealth, and the American Dream."
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Fiction",
        price: 599,
        originalPrice: 799,
        rating: 4.8,
        reviews: 2156,
        image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop&q=90",
        description: "A gripping tale of racial injustice and childhood innocence in the American South. Told through the eyes of Scout Finch, this novel explores themes of morality and prejudice."
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        category: "Fiction",
        price: 549,
        originalPrice: 699,
        rating: 4.7,
        reviews: 3456,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&q=90",
        description: "A dystopian novel about totalitarian surveillance and thought control. Winston Smith rebels against the Party in a world where Big Brother is always watching."
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "Fiction",
        price: 449,
        originalPrice: 599,
        rating: 4.6,
        reviews: 1890,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop&q=90",
        description: "A romantic novel about Elizabeth Bennet and Mr. Darcy. Set in 19th century England, it explores themes of love, class, and social expectations."
    },
    {
        id: 5,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        category: "Fiction",
        price: 499,
        originalPrice: 649,
        rating: 4.3,
        reviews: 987,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
        description: "A controversial coming-of-age story about Holden Caulfield, a teenager struggling with alienation and loss of innocence in post-war America."
    },
    {
        id: 6,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        price: 649,
        originalPrice: 799,
        rating: 4.6,
        reviews: 2345,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop&q=90",
        description: "An accessible exploration of cosmology, black holes, and the nature of time. Hawking explains complex scientific concepts in understandable terms."
    },
    {
        id: 7,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        price: 699,
        originalPrice: 899,
        rating: 4.7,
        reviews: 3456,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&q=90",
        description: "A brief history of humankind, exploring how Homo sapiens conquered the world through cognitive, agricultural, and scientific revolutions."
    },
    {
        id: 8,
        title: "The Selfish Gene",
        author: "Richard Dawkins",
        category: "Science",
        price: 599,
        originalPrice: 749,
        rating: 4.5,
        reviews: 1876,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
        description: "A groundbreaking work on evolutionary biology, explaining how genes drive evolution and shape behavior in all living organisms."
    },
    {
        id: 9,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self-Help",
        price: 749,
        originalPrice: 949,
        rating: 4.8,
        reviews: 4567,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop&q=90",
        description: "A practical guide to building good habits and breaking bad ones. Learn how small changes can lead to remarkable results in your life."
    },
    {
        id: 10,
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen R. Covey",
        category: "Self-Help",
        price: 799,
        originalPrice: 999,
        rating: 4.6,
        reviews: 5234,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop&q=80",
        description: "A powerful lesson in personal change. This book presents a principle-centered approach for solving personal and professional problems."
    },
    {
        id: 11,
        title: "The Art of War",
        author: "Sun Tzu",
        category: "Business",
        price: 399,
        originalPrice: 499,
        rating: 4.4,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop&q=90",
        description: "An ancient Chinese military treatise that has become a guide for business strategy and leadership in the modern world."
    },
    {
        id: 12,
        title: "Good to Great",
        author: "Jim Collins",
        category: "Business",
        price: 849,
        originalPrice: 1049,
        rating: 4.7,
        reviews: 3124,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&q=90",
        description: "Why some companies make the leap from good to great while others don't. Based on extensive research of successful companies."
    },
    {
        id: 13,
        title: "The Design of Everyday Things",
        author: "Don Norman",
        category: "Art & Design",
        price: 699,
        originalPrice: 849,
        rating: 4.5,
        reviews: 2134,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
        description: "A guide to understanding how design affects our daily lives. Learn about user-centered design and the psychology of everyday objects."
    },
    {
        id: 14,
        title: "Thinking, Fast and Slow",
        author: "Daniel Kahneman",
        category: "Self-Help",
        price: 749,
        originalPrice: 949,
        rating: 4.8,
        reviews: 4123,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop&q=90",
        description: "A groundbreaking tour of the mind and explains the two systems that drive the way we think. Winner of the Nobel Prize in Economics."
    },
    {
        id: 15,
        title: "The World Wars",
        author: "Various Authors",
        category: "History",
        price: 949,
        originalPrice: 1199,
        rating: 4.6,
        reviews: 1876,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop&q=80",
        description: "A comprehensive account of the two world wars that shaped the 20th century. Detailed analysis of causes, events, and consequences."
    },
    {
        id: 16,
        title: "The Elements of Style",
        author: "William Strunk Jr.",
        category: "Art & Design",
        price: 349,
        originalPrice: 449,
        rating: 4.3,
        reviews: 987,
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop&q=90",
        description: "A timeless guide to writing well. Essential rules for clear, concise, and effective writing that every writer should know."
    },
    {
        id: 17,
        title: "The Power of Now",
        author: "Eckhart Tolle",
        category: "Self-Help",
        price: 649,
        originalPrice: 799,
        rating: 4.7,
        reviews: 3456,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&q=90",
        description: "A guide to spiritual enlightenment. Learn to free yourself from the pain of the past and anxiety about the future by living in the present."
    },
    {
        id: 18,
        title: "The Lean Startup",
        author: "Eric Ries",
        category: "Business",
        price: 799,
        originalPrice: 999,
        rating: 4.6,
        reviews: 2789,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
        description: "A new approach to business that's being adopted around the world. Learn how to build a sustainable business through continuous innovation."
    }
];

/**
 * Add default ratings to books that don't have them
 * This ensures all books have rating data for display
 */
booksData.forEach(book => {
    if (!book.rating) {
        // Generate random rating between 3.5 and 5.0
        book.rating = (Math.random() * 1.5 + 3.5).toFixed(1);
    }
    if (!book.reviews) {
        // Generate random review count
        book.reviews = Math.floor(Math.random() * 3000) + 100;
    }
    if (!book.originalPrice) {
        // Set original price slightly higher than current price
        book.originalPrice = (book.price * 1.2).toFixed(2);
    }
});


