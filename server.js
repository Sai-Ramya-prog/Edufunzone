const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'M9951730115r@',        // your MySQL password
    database: 'edufunzone'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL');
});

app.post('/signup', (req, res) => {
    const { username, email, password } = req.body;
    const query = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
    db.query(query, [username, email, password], (err, result) => {
        if (err) return res.send('Error during signup');
        res.redirect('/index.html');
    });
});


app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
    db.query(query, [email, password], (err, result) => {
        if (err) return res.send('Error during login');
        if (result.length > 0) {
            // Redirect to the index.html page
            res.redirect('/index.html');
        } else {
            res.send('Invalid email or password');
        }
    });
});


app.listen(3000, () => console.log('Server running on http://localhost:3000'));
