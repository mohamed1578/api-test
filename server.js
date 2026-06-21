const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // lets the server read JSON sent in POST requests

let users = [];

app.get('/', (req, res) => {
    res.send('API is running!');
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    const { name } = req.body;

    const newUser = {
        id: users.length + 1,
        name: name
    };

    users.push(newUser); // actually save it into the shared array
    res.status(201).json(newUser);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});