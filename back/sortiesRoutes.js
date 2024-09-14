const express = require('express');
const router = express.Router();
const { createSortie, deleteSortie } = require('./Controllers/SortiesController'); 

router.post('/', createSortie);

router.delete('/:id', deleteSortie);

module.exports = router;
