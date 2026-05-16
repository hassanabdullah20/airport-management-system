const express = require('express');
const Flight = require('../models/Flight');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', async (req, res) => {
    try {
        const flight = await Flight.create(req.body);
        res.status(201).json({
            message: 'Flight created successfully.',
            flight
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const flights = await Flight.find().sort({ createdAt: -1 });
        res.json(flights);
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const flight = await Flight.findByIdAndDelete(req.params.id);

        if (!flight) {
            return res.status(404).json({ message: 'Flight not found.' });
        }

        res.json({ message: 'Flight deleted successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

module.exports = router;
