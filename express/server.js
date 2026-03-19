const express = require('express');

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

let students = [
    { id: 1, name: 'divyansh' },
    { id: 2, name: 'dipu' },
];

app.get('/', (req, res) => {
    res.render('Home', { students });
});

app.post('/insertData', (req, res) => {
    const { id, name } = req.body;

    students.push({
        id: Number(id),
        name,
    });

    return res.redirect('/');
});

app.get('/delete', (req, res) => {
    const id = Number(req.query.id);

    students = students.filter(el => el.id != id);

    res.redirect('/');
});

app.listen(8990, () => {
    console.log('Server running on port 8990');
});