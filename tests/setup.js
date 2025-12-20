const mongoose = require('mongoose');

// Test environment setup
process.env.NODE_ENV = 'test';

// Global teardown
afterAll(async () => {
    // Agar mongoose use kar rahe ho to:
    if (mongoose.connection.readyState !== 0) {
        await mongoose.connection.close();
    }
});
