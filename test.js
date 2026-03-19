const fs = require('fs');
fs.writeFileSync('test.txt', 'Hello, World!');
fs.appendFileSync('test.txt', '\n abey saale rehne dena!!.');

const a = fs.readFileSync('test.txt');
console.log(a.toString());

fs.renameSync('test.txt', 'newTest.txt');
// fs.unlinkSync('newTest.txt');

const hello = () => {
    console.log('the D...');
};

module.exports = hello;