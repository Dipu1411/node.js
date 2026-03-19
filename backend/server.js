const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const db = require('./db');
const User = require('./userModel');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/upload', express.static('upload'));

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'upload/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    },
});

const upload = multer({ storage });

app.post('/insertData', upload.single('image'), async(req, res) => {
    const image = req.file ? req.file.filename : '';

    const data = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        image: image,
    });

    res.json(data);
});

app.get('/getUsers', async(req, res) => {
    const data = await User.find();

    res.json(data);
});

app.get('/delete/:id', async(req, res) => {
    const user = await User.findById(req.params.id);

    if (user.image) {
        fs.unlinkSync('upload/' + user.image);
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ message: 'Deleted' });
});

app.post('/update/:id', upload.single('image'), async(req, res) => {
    const user = await User.findById(req.params.id);

    const updateData = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
    };

    if (req.file) {
        if (user.image) {
            fs.unlinkSync('upload/' + user.image);
        }

        updateData.image = req.file.filename;
    }

    const data = await User.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
    });

    res.json(data);
});

app.listen(8990, () => {
    console.log('Server running on 8990');
});