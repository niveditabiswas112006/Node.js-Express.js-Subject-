const express = require('express');
const db=require('./db');
const userRoutes=require('./router/userRouter');
const hospitalRoutes=require('./router/hospitalRouter');

const app = express();

app.use(express.json());

app.use('/users', userRoutes);
app.use('/hospitals', hospitalRoutes);

app.listen(4000,()=>{
    console.log('Server is running on port 4000');
});


