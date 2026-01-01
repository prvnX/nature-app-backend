const Place = require('../models/Place');

exports.createPlace = async (req, res) => {
    try {
        const { name, description, location, imageUrl } = req.body;

        const newPlace = new Place({
            name,
            description,
            location,
            imageUrl
        });

        const savedPlace = await newPlace.save();

        res.status(201).json(savedPlace);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getPlaces = async (req, res) => {
    try {
        const places = await Place.find();
        res.json(places);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
