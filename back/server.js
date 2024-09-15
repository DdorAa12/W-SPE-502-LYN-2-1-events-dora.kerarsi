const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const PORT = process.env.DB_PORT
const HOST = process.env.DB_HOST;

const app = express();
app.use(cors({
  origin: 'http://localhost:5175',
  methods: ['GET', 'POST'],
  credentials: true
}));
app.use(express.json());  
app.use(express.urlencoded({ extended: true }));
mongoose.set('strictPopulate', false);
const sortieRoutes = require('./sortiesRoutes.js');
const participantRoutes = require('./participantsRoutes');
const oauthRouter = require('./OAuth.js');
app.use('/oauth', oauthRouter);
app.use('/sorties', sortieRoutes);
app.use('/participants', participantRoutes); 
app.get('/', (req, res) => {
  console.log('server lancer ')
  res.send('Hello World');
});




mongoose.connect("mongodb+srv://admin:admin@atlascluster.ayyrm.mongodb.net/my_events?tls=true ", { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connecté à MongoDB'))
  .catch(err => console.error('Erreur de connexion à MongoDB:', err));


app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});