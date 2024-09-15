const express = require('express');

const router = express.Router();

const participantsControllers = require('../controllers/participants.controller');
const authMiddleware = require("../middlewares/auth.middleware");

/*** Routage de participants */
router.post('/add', authMiddleware.checkTokenMiddleware, participantsControllers.addParticipant);
router.delete('/remove', authMiddleware.checkTokenMiddleware, participantsControllers.removeParticipant);

module.exports = router;
