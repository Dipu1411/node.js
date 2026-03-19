const express = require('express');
const db = require('./config/db');
const User = require('./model/userModel');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use('/upload', express.static(path.join(__dirname, 'upload')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'upload/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});

const upload = multer({ storage });

app.post('/insertData', upload.single('image'), async(req, res) => {
    const image = req.file ? req.file.path : '';

    await User.create({
        username: req.body.username,
        password: req.body.password,
        image,
    });

    res.redirect('/');
});

app.get('/', async(req, res) => {
    const data = await User.find();
    res.render('home', { data });
});

app.get('/delete/:id', async(req, res) => {
    const user = await User.findById(req.params.id);

    if (user.image) fs.unlinkSync(user.image);

    await User.findByIdAndDelete(req.params.id);

    res.redirect('/');
});

app.get('/edit/:id', async(req, res) => {
    const data = await User.findById(req.params.id);

    res.render('edit', { data });
});

app.post('/update/:id', upload.single('image'), async(req, res) => {
    const user = await User.findById(req.params.id);

    const updateData = {
        username: req.body.username,
        password: req.body.password,
    };

    if (req.file) {
        if (user.image) fs.unlinkSync(user.image);
        updateData.image = req.file.path;
    }

    await User.findByIdAndUpdate(req.params.id, updateData);

    res.redirect('/');
});

app.listen(8990, () => console.log('server running on 8990'));