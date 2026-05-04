const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./db');
const bookRoutes = require('./routes/bookRoutes');
const authorRoutes = require('./routes/authorRoutes');

const app = express();
app.use(express.json());

connectDB();

app.use('/api', bookRoutes);
app.use('/api', authorRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port`, PORT);
});