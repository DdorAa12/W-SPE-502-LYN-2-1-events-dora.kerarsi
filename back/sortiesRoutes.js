const express = require('express');
const router = express.Router();
const { createSortie, deleteSortie , getAllSorties ,getSortiesByUserId, getSortiesByAdmin , getSortiesByEventName} = require('./Controllers/SortiesController'); 

router.post('/', createSortie);
router.get('/', getAllSorties)
router.get('/byuser/:userId' , getSortiesByUserId )
router.get('/byadmin/:userId', getSortiesByAdmin);
router.get('/byevent/:eventName', getSortiesByEventName);
router.delete('/:id', deleteSortie);

module.exports = router;
