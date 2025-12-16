const mongoose = require('mongoose');
const Employee = require('./models/employee');

mongoose.connect('mongodb://localhost:27017/itm');

const db = mongoose.connection;

db.on('connected', ()=>{
    console.log('Database connected successfully');
});

db.on('disconnected', ()=>{
    console.log('Database disconnected');
});

db.on('error', (err)=>{
    console.log('Database connection error: ', err);
});

module.exports = db;