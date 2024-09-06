const express = require('express');
const router = express.Router();
const { OAuth2Client } = require('google-auth-library');
const fetch = require('node-fetch');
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
        scope: 'https://www.googleapis.com/auth/userinfo.profile openid',
        prompt: 'consent'
    });

    res.json({ url: authorizeUrl });
});

async function getUserData(access_token) {
    const response = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${access_token}`);
    const data = await response.json();
    console.log('data', data);
}

router.get('/', async function (req, res, next) {
    const code = req.query.code;
    try {
        const redirectURL = 'http://localhost:8000/oauth';
        const oauth2Client = new OAuth2Client(
            process.env.CLIENT_ID,
            process.env.CLIENT_SECRET,
            redirectURL
        );

        const { tokens } = await oauth2Client.getToken(code);
        oauth2Client.setCredentials(tokens);
        console.log('Token acquired');
        const user = oauth2Client.credentials;
        console.log('user connected , credentials : ', user);
        await getUserData(user.access_token);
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
