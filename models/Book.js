const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author',
    },
    price: Number,
    genre: {
        type: String,
        enum: ['fiction', 'non-fiction', 'science fiction', 'fantasy', 'biography', 'history', 'children']
    },
    inStock: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    publishedYear: Number
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;