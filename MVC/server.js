const express = require('express');
require('./config/db');

const u_Router = require('./routes/userRouter');

const app = express();

app.use(express.json());

app.use('/user', u_Router);

app.listen(8914, () => {
    console.log('server chalu');
});