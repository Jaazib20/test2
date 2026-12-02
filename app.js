
const express = require('express');
const dotenv = require('dotenv');

// Import middleware
const requestLogger = require('./middleware/logger');

// Load config from .env
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Essential Middleware
app.use(express.json());
app.use(requestLogger);

// API Key Middleware
const checkApiKey = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    if (apiKey !== process.env.API_SECRET) {
        return res.status(403).json({
            message: 'Forbidden: Invalid API Key'
        });
    }

    next();
};

// Import products router
const productsRouter = require('./routes/products')(checkApiKey);

// Mount products router
app.use('/api/products', productsRouter);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        service: process.env.SERVICE_NAME
    });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: 'Internal Server Error'
    });
});

// Start Server
app.listen(port, () => {
    console.log(`${process.env.SERVICE_NAME} running on http://localhost:${port}`);
});
