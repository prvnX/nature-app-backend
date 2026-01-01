const express = require('express');
const router = express.Router();
const placeController = require('../controllers/placeController');

// @route   POST api/places
// @desc    Create a new place
// @access  Public
router.post('/', placeController.createPlace);

// @route   GET api/places
// @desc    Get all places
// @access  Public
router.get('/', placeController.getPlaces);

module.exports = router;
