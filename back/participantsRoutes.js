const express = require('express');
const router = express.Router();
const { addParticipant, removeParticipant, getParticipantsBySortieId } = require('./Controllers/ParticipantsController');

router.post('/add', addParticipant);
router.get('/sorties/:sortieId', getParticipantsBySortieId);
router.delete('/remove', removeParticipant);

module.exports = router;
