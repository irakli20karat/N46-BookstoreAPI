const Book = require('../models/Book');

const createBooks = async (req, res) => {
    try {
        let book = await Book.create(req.body);
        res.status(201).json({ message: 'Created', data: book });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const getBooks = async (req, res) => {
    try {
        const { genre, sort, order = 'asc', page = 1, limit = 10} = req.query;

        let filter = {};
        if(genre) filter.genre = genre;

        let sortOpt = {};
        if(sort) sortOpt[sort] = order === 'asc' ? 1 : -1;

        let skip = (page - 1) * limit;

        const books = await Book.find(filter).sort(sortOpt).skip(skip).limit(+limit);

        res.status(200).json({ data: books });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const getBooksByID = async (req, res) => {
    try {
        let books = await Book.findById(req.params.id).populate('author');
        res.status(200).json({ data: books });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const updateBooksByID = async (req, res) => {
    try {
        let books = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ data: books });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const deleteBooksByID = async (req, res) => {
    try {
        let books = await Book.deleteOne({ "_id": req.params.id });
        res.status(200).json({ data: books });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

module.exports = { createBooks, getBooks, getBooksByID, updateBooksByID, deleteBooksByID };