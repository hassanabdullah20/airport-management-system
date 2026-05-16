const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
    flightNumber: {
        type: String,
        required: true,
        trim: true
    },
    from: {
        type: String,
        required: true,
        trim: true
    },
    to: {
        type: String,
        required: true,
        trim: true
    },
    departureTime: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Flight', flightSchema);
