const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/dipu123');

const db = mongoose.connection;

db.on('connected', () => {
    console.log('Database Connected');
});



module.exports = db;