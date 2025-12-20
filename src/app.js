const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// IMPORTANT: Database connection ko conditional rakho
let connectDB;
if (process.env.NODE_ENV !== 'test') {
    connectDB = require('../config/database');
}

const todoRoutes = require('./routes/todoRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API Routes
app.use('/api/todos', todoRoutes);

// Error handling middleware
app.use(errorHandler);

// Server creation function
const startServer = () => {
    const PORT = process.env.PORT || 3000;
    const server = app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`Frontend available at: http://localhost:${PORT}`);
    });
    return server;
};

// Export for testing
module.exports = { app, startServer };

// Only connect DB and start server if NOT in test environment
if (process.env.NODE_ENV !== 'test') {
    connectDB();
    startServer();
}
