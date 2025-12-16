const mongoose = require('mongoose');
const Employee = require('./models/Employee');

mongoose.connect('mongodb://localhost:27017/itm');

const db=mongoose.connection;

db.on('connected', ()=>{    
    console.log('DataBase Connected Successfully');
});

db.on('disconnected', ()=>{
    console.log('Disconnected Successfully');
});

db.on('error', (err)=>{
    console.log('DataBase Connected error:', err);
});

module.exports=db;