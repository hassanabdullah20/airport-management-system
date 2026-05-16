const mongoose = require('mongoose');

const airportSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    city: {
        type: String,
        required: true,
        trim: true
    },
    country: {
        type: String,
        required: true,
        trim: true
    },
    code: {
        type: String,
        trim: true,
        uppercase: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Airport', airportSchema);
