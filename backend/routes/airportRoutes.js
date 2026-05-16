const express = require('express');
const Airport = require('../models/Airport');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', async (req, res) => {
    try {
        const { name, city, country, code } = req.body;

        if (!name || !city || !country) {
            return res.status(400).json({
                message: 'name, city, and country are required.'
            });
        }

        const airport = await Airport.create({ name, city, country, code });
        res.status(201).json({
            message: 'Airport created successfully.',
            airport
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const airports = await Airport.find().sort({ createdAt: -1 });
        res.json(airports);
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const airport = await Airport.findById(req.params.id);

        if (!airport) {
            return res.status(404).json({ message: 'Airport not found.' });
        }

        res.json(airport);
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const airport = await Airport.findByIdAndDelete(req.params.id);

        if (!airport) {
            return res.status(404).json({ message: 'Airport not found.' });
        }

        res.json({ message: 'Airport deleted successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

module.exports = router;
