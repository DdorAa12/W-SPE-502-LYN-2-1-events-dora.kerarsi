const express = require('express');
const app = express();
const router = express.Router();
const cors = require('cors')

const mongoose = require('mongoose');

require('dotenv').config();
const PORT = process.env.DB_PORT
const HOST = process.env.DB_HOST;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
}));

app.use('/', router)

/*** Import Route modules */
const oauthRouter = require('./src/routes/OAuth.router');
const sortieRoutes = require('./src/routes/sorties.router');
const participantRoutes = require('./src/routes/participants.router');

/*** ROUTAGE */
router.get('/', (req, res) => res.send('HELLO WORLD'))

router.use('/oauth', oauthRouter)
router.use('/sorties', sortieRoutes)
router.use('/participants', participantRoutes);

router.get('*', (req, res) => res.status(501).json('What the hell are you doing !?!'))


/*** Start serveur & DB */
mongoose.set('strictPopulate', false);
mongoose.connect("mongodb+srv://admin:admin@atlascluster.ayyrm.mongodb.net/my_events?tls=true ")
  .then(() => {
    console.log('Connected to MongoDB');

    app.listen(PORT, HOST, () => {
      console.log(`Server running on http://${HOST}:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });