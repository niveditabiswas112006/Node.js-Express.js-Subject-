const express = require('express');
const employeeRouter = require('./router/employeeRouter');
const db = require('./db');
const cors=require('cors');

const requestLogger = (request, response, next)=>{
    console.log(`${request.method} ${request.url}`);
    next();
}

const app = express();
app.use(express.json());
app.use(cors());
app.use(requestLogger);
app.use('/employees', employeeRouter);

app.listen(4000,()=>{
    console.log('Server is running on port 4000');
});