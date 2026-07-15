const express = require('express');
const path = require('path');

const app = express();
const port = 8003;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/gethello', (req, res) => {
    res.send('Hello NodeJS!!');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});