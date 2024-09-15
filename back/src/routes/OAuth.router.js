const express = require('express');
const router = express.Router();
const { OAuth2Client } = require('google-auth-library');
const fetch = require('node-fetch');
const axios = require('axios');
const { createOrUpdateUser, createUserDis, updateUser ,getUserById } = require('../controllers/users.controller')
require('dotenv').config();

const jwt = require('jsonwebtoken')
const JWT_SECRET = 'doraxcyprienxevent'


const User = require('../models/user.model');

router.post('/', async function (req, res, next) {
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

        const userCreated = await createOrUpdateUser(userData)
        console.log("userCreated:", userCreated)

        const ticket = await oauth2Client.verifyIdToken({
            idToken: tokens.id_token,
            audience: process.env.CLIENT_ID,
        });
        const payload = ticket.getPayload();

        const customJwt = jwt.sign(
            {
                id: userCreated._id,
                sub: payload['sub'],
                email: payload['email'],
                name: payload['name'],
                picture: payload['picture']
            },
            JWT_SECRET,
            { expiresIn: "24h" }
        )

        res.send(`
            <script>
                const messageData = {
                    status: 'authenticated',
                    user: ${JSON.stringify(userCreated)},
                    token: ${JSON.stringify(customJwt)}
                };
                window.opener.postMessage(messageData, '*');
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

            const userCreated = await createUserDis(userinfo.data)
            console.log("userCreated:", userCreated);

            res.send(`
                <script>
                    const messageData = {
                        status: 'authenticated',
                        user: ${JSON.stringify(userCreated)} 
                    };
                    window.opener.postMessage(messageData, '*');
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

router.get('/update', async function (req, res, next) {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'POST, GET');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Referrer-Policy', 'no-referrer-when-downgrade');

    const userData = req.query
    console.log('Received user data:', userData);
    try {
        let user = await User.findOne({ email: userData.email });
        console.log(userData)
        if (!user) {
            console.log('User not found');
            return null;
        }

        if (userData.given_name) {
            user.given_name = userData.given_name;
        }
        if (userData.picture) {
            user.picture = userData.picture;
        }
        await user.save();

        console.log('User updated successfully:', user);
        res.json(user);
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
})

router.get('/user', async function (req, res) {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'POST, GET');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Referrer-Policy', 'no-referrer-when-downgrade');
    const email = req.query.email
    let user = await User.findOne({ email: email });
    res.json(user)
})


router.get('/:userId', getUserById);

module.exports = router;
