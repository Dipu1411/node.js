const userModel = require('../userModel/userModel');
const jwt = require('jsonwebtoken');

const addUser = async(req, res) => {
    const { username, password, role } = req.body;
    const data = await userModel.create({
        username: username,
        password: password,
        role: role || 'user',
    });
    return res.send(data);
};

const getUser = async(req, res) => {
    const data = await userModel.find(req.body);
    res.send(data);
};

const updateUser = async(req, res) => {
    const id = req.params.id;
    const data = await userModel.findByIdAndUpdate(id, req.body, { new: true });
    res.send(data);
};

const deleteUser = async(req, res) => {
    const id = req.params.id;
    const data = await userModel.findByIdAndDelete(id);
    res.send(data);
};

const login = async(req, res) => {
    const { username, password } = req.body;

    const data = await userModel.findOne({ username });

    if (!data) {
        return res.send('username not exist');
    } else if (data.password !== password) {
        return res.send('password is incorrect');
    } else {
        let payload = {
            username: data.username,
            password: data.password,
            role: data.role,
        };

        const info = jwt.sign(payload, 'secretKey'); // ✅ FIXED

        res.send(info);
    }
};

const verify = async(req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1];

        const info = jwt.verify(token, 'secretKey'); // ✅ FIXED

        req.user = info;
        next();
    } catch (err) {
        res.status(401).send('Invalid Token');
    }
};

const Home = (req, res) => {
    res.send('home');
};

module.exports = {
    addUser,
    getUser,
    updateUser,
    deleteUser,
    login,
    verify,
    Home,
};