const express = require('express');
const Passenger = require('../models/Passenger');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', async (req, res) => {
    try {
        const passenger = await Passenger.create(req.body);
        res.status(201).json({
            message: 'Passenger created successfully.',
            passenger
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const passengers = await Passenger.find().sort({ createdAt: -1 });
        res.json(passengers);
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const passenger = await Passenger.findById(req.params.id);

        if (!passenger) {
            return res.status(404).json({ message: 'Passenger not found.' });
        }

        res.json(passenger);
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const passenger = await Passenger.findByIdAndDelete(req.params.id);

        if (!passenger) {
            return res.status(404).json({ message: 'Passenger not found.' });
        }

        res.json({ message: 'Passenger deleted successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

module.exports = router;
