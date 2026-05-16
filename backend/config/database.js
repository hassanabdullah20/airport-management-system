const mongoose = require('mongoose');
const ensureAdmin = require('../utils/ensureAdmin');

const connectDB = async () => {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/airport_management';

    try {
        await mongoose.connect(uri);
        console.log('MongoDB connected');
        await ensureAdmin();
    } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        console.error('Start MongoDB first, then run: npm run dev');
        throw err;
    }
};

module.exports = connectDB;
