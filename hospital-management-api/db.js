const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/itm');

const db=mongoose.connection;

db.on('connected', ()=>{    
    console.log('connected successfully');
});

db.on('disconnected', ()=>{
    console.log('disconnected');
});

db.on('error',(error)=>{
    console.log(error);
});

module.exports=db;