const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        trim: true
    },
    passportId: {
        type: String,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Passenger', passengerSchema);
