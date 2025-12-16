const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const users = [
    { id: 1, name: 'Alice', email: "alice@example.com" },
    { id: 2, name: 'Bob', email: "bob@example.com" },
    { id: 3, name: 'Charlie', email: "charlie@example.com" }
];

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    io.emit('users', users);

    // Add new user
    socket.on('addUser', (user) => {
        const newUser = {
            id: users.length ? users[users.length - 1].id + 1 : 1,
            name: user.name,
            email: user.email
        };
        users.push(newUser);
        io.emit('users', users);
    });

    // Delete user
    socket.on('delete-user', (id) => {
        const index = users.findIndex((user) => user.id === Number(id));
        if (index !== -1) {
            users.splice(index, 1);
            io.emit('users', users);
        }
    });

    // Update user
    socket.on('update-user', (updatedUser) => {
        const user = users.find((u) => u.id === Number(updatedUser.id));
        if (user) {
            user.name = updatedUser.name;
            user.email = updatedUser.email;
            io.emit('users', users);
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

server.listen(4000, () => {
    console.log('Server is running on port 4000');
});

// on-fetch the info
// emit-send the info