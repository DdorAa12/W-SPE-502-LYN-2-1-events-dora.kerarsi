const express = require('express');
const router = express.Router();
const { OAuth2Client } = require('google-auth-library');
const fetch = require('node-fetch');
const axios = require('axios');
const { createOrUpdateUser,createUserDis }  = require('./Controllers/UsersController')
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
            'https://www.googleapis.com/auth/userinfo.email',
            'https://www.googleapis.com/auth/userinfo.profile', 
            'openid', 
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
        createOrUpdateUser(userData)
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



router.get('/discord', async function (req, res, next) {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'POST, GET');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Referrer-Policy', 'no-referrer-when-downgrade');

    const { code } = req.query;
    
    try {
        const formData = new URLSearchParams({
            client_id: process.env.Dis_Client_ID,
            client_secret: process.env.Dis_Client_Secret,
            grant_type: 'authorization_code',
            code: code.toString(),
            redirect_uri: 'http://localhost:8000/oauth/discord' 
        });

        const output = await axios.post('https://discord.com/api/v10/oauth2/token', formData, {
            headers: { 
                'Content-Type': 'application/x-www-form-urlencoded' 
            }
        });

        if (output.data) {
            const access = output.data.access_token; 

            const userinfo = await axios.get('https://discord.com/api/v10/users/@me', {
                headers: {
                    'Authorization': `Bearer ${access}`
                }
            });

            console.log(userinfo.data); 
            createUserDis(userinfo.data) 
            res.send(`
                <script>
                    window.opener.postMessage('authenticated', '*');
                    window.close();
                </script>
            `);
        } else {
            res.status(400).send('Erreur lors de la récupération du token');
        }
    } catch (error) {
        console.error('Erreur lors de l\'appel API Discord:', error);
        res.status(500).send('Erreur interne du serveur');
    }
});



module.exports = router;
