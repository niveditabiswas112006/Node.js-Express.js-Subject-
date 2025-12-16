const express = require('express');
const cors = require('cors');

// Correct router paths (folder is `routers/` not `routes/`)
const userRoutes = require('./routers/userRouters');
const restaurantRoutes = require('./routers/restaurantRouters');
const menuRoutes = require('./routers/menuRouters');

const db = require('./db');
const app = express();
app.use(express.json());
app.use(cors());

// Routes (use the variables we required above)
app.use('/user', userRoutes);
app.use('/restaurants', restaurantRoutes);
app.use('/menuitem', menuRoutes);

app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});