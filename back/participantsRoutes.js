const express = require('express');
const router = express.Router();
const { addParticipant, removeParticipant } = require('./Controllers/ParticipantsController');

router.post('/add', addParticipant);

router.post('/remove', removeParticipant);

module.exports = router;
