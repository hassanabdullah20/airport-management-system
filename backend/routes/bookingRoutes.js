const express = require('express');
const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', async (req, res) => {
    try {
        const { passengerName, flightNumber, date } = req.body;

        if (!passengerName || !flightNumber || !date) {
            return res.status(400).json({
                message: 'passengerName, flightNumber, and date are required.'
            });
        }

        const bookingData = {
            passengerName,
            flightNumber,
            date: new Date(date)
        };

        if (req.user?.id) {
            bookingData.createdBy = req.user.id;
        }

        const booking = await Booking.create(bookingData);

        res.status(201).json({
            message: 'Booking created successfully.',
            booking
        });
    } catch (err) {
        console.error(err && err.stack ? err.stack : err);
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        console.error(err && err.stack ? err.stack : err);
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found.' });
        }

        res.json(booking);
    } catch (err) {
        console.error(err && err.stack ? err.stack : err);
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found.' });
        }

        res.json({ message: 'Booking deleted successfully.' });
    } catch (err) {
        console.error(err && err.stack ? err.stack : err);
        res.status(500).json({ message: 'Server error.', error: err.message });
    }
});

module.exports = router;
