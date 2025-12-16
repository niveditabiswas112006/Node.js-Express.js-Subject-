const express = require('express');
const employeeRouter = require('./router/employeeRouter');
const db = require('./db');

const requestLogger = (request, response, next) => {
    console.log(`${request.method} : ${request.url}`);
    next();
};

const app = express();
app.use(express.json());
app.use(requestLogger);

app.use('/employees', employeeRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});