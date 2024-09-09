const express = require('express');
const router = express.Router();
const { OAuth2Client } = require('google-auth-library');
const fetch = require('node-fetch');
const axios = require('axios');
const addController = require('./Controllers/UsersController')
require('dotenv').config();

router.post('/', async function (req, res, next) {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'POST, GET');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Referrer-Policy', 'no-referrer-when-downgrade');

    const redirectURL = 'http://localhost:8000/oauth';
    const oauth2Client = new OAuth2Client(
        process.env.CLIENT_ID,
        process.env.CLIENT_SECRET,
        redirectURL
    );

    const authorizeUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: [
            'https://www.googleapis.com/auth/userinfo.email', // For email
            'https://www.googleapis.com/auth/userinfo.profile', // For profile info
            'openid', // To get the OpenID token
        ],
         prompt: 'consent'
    });

    res.json({ url: authorizeUrl });
});

async function getUserData(access_token) {
    const response = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${access_token}`);
    const data = await response.json();
    return data
}

router.get('/', async function (req, res, next) {
    const code = req.query.code;
    console.log('code', req.query)
    try {
        const redirectURL = 'http://localhost:8000/oauth';
        const oauth2Client = new OAuth2Client(
            process.env.CLIENT_ID,
            process.env.CLIENT_SECRET,
            redirectURL
        );
        const { tokens } = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(tokens);
        console.log('Token acquired', tokens.access_token);
        const userData = await getUserData(tokens.access_token);
        console.log('User data:', userData);
        addController(userData)
        res.send(`
            <script>
                window.opener.postMessage('authenticated', '*');
                window.close();
            </script>
        `);
    } catch (err) {
        console.error('Error with signing in with Google:', err);
        res.status(500).send('Error with signing in with Google');
    }
});



module.exports = router;
