const express = require('express');

const router = express.Router();

const sortiesControllers = require('../controllers/sorties.controller');

const authMiddleware = require('../middlewares/auth.middleware')
const participantsControllers = require("../controllers/participants.controller");

/*** Routage de sorties */
router.get('/', sortiesControllers.getAllSorties)

router.post('/', authMiddleware.checkTokenMiddleware, sortiesControllers.createSortie);
router.delete('/:id', authMiddleware.checkTokenMiddleware,sortiesControllers.deleteSortie);

router.get('/byuser' , authMiddleware.checkTokenMiddleware, sortiesControllers.getSortiesByUser)
router.get('/byuser/:userId' , sortiesControllers.getSortiesByUserId)
router.get('/byadmin/:userId', sortiesControllers.getSortiesByAdmin);
router.get('/byevent/:eventUID', sortiesControllers.getSortiesByEventUID);

router.get('/participants/:sortieId', sortiesControllers.getParticipantsBySortieId);

module.exports = router;
