//MongoDB connnection
const mongoose = require('mongoose');

// Attempt connection and report immediate errors
mongoose.connect('mongodb://localhost:27017/restaurantAPI')
    .then(() => console.log('MongoDB initial connection successful'))
    .catch((err) => console.error('MongoDB initial connection error:', err));

const db = mongoose.connection;

db.on('connected', () => {
    console.log('connected successfully');
});

db.on('disconnected', () => {
    console.log('disconnected');
});

db.on('error', (error) => {
    console.error('MongoDB connection error:', error);
});

module.exports = db;