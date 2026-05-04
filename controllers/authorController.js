const Author = require('../models/Author');

const createAuthors = async (req, res) => {
    try {
        let author = await Author.create(req.body);
        res.status(201).json({ message: 'Created', data: author });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const getAuthors = async (req, res) => {
    try {
        let author = await Author.find();
        res.status(200).json({ data: author });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const getAuthorsByID = async (req, res) => {
    try {
        let author = await Author.findById(req.params.id);
        res.status(200).json({ data: author });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const updateAuthorsByID = async (req, res) => {
    try {
        let author = await Author.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ data: author });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

const deleteAuthorsByID = async (req, res) => {
    try {
        let author = await Author.deleteOne({ "_id": req.params.id });
        res.status(200).json({ data: author });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
}

module.exports = { createAuthors, getAuthors, getAuthorsByID, updateAuthorsByID, deleteAuthorsByID };