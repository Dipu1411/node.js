const express = require('express');

const {
    addUser,
    getUser,
    updateUser,
    deleteUser,
    login,
    verify,
    Home,
} = require('../controller/userController');

const auth = require('../middleware/auth'); // ✅ ADD THIS LINE

const u_Router = express.Router();

u_Router.post('/add', addUser);
u_Router.get('/all', getUser);
u_Router.put('/update/:id', updateUser);
u_Router.delete('/delete/:id', deleteUser);
u_Router.post('/login', login);
u_Router.post('/verify', verify);
u_Router.get('/', verify, auth, Home);

module.exports = u_Router;