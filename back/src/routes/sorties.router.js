const express = require('express');

const router = express.Router();

const sortiesControllers = require('../controllers/SortiesController');

const authMiddleware = require('../middlewares/auth.middleware')

/*** Routage de sorties */
router.get('/', sortiesControllers.getAllSorties)

router.post('/', authMiddleware.checkTokenMiddleware, sortiesControllers.createSortie);
router.delete('/:id', authMiddleware.checkTokenMiddleware,sortiesControllers.deleteSortie);

router.get('/byuser/:userId' , sortiesControllers.getSortiesByUserId)
router.get('/byadmin/:userId', sortiesControllers.getSortiesByAdmin);
router.get('/byevent/:eventUID', sortiesControllers.getSortiesByEventUID);

module.exports = router;
