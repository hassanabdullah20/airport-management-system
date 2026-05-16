const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    passengerName: {
        type: String,
        required: true,
        trim: true
    },
    flightNumber: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: Date,
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
