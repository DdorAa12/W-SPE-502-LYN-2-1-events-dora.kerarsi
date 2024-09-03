const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const PORT = process.env.DB_PORT 
const HOST = process.env.DB_HOST;

const app = express();
app.use(cors());

app.get('/', (req, res) => {
    console.log('server lancer ')
    res.send('Hello World');
});


app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});