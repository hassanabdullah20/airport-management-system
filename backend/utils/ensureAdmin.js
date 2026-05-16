const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function ensureAdmin() {
    const email = 'admin@airport.com';
    const exists = await User.findOne({ email });

    if (exists) {
        return;
    }

    const password = await bcrypt.hash('admin123', 10);

    await User.create({
        name: 'System Admin',
        email,
        password,
        role: 'admin'
    });

    console.log('Default admin ready: admin@airport.com / admin123');
}

module.exports = ensureAdmin;
