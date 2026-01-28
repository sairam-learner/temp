const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ieee-app';

// Middleware (CORS MUST BE FIRST)
const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000', 'http://127.0.0.1:5173'];
app.use(cors({
    origin: function (origin, callback) {
        // allow requests with no origin 
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, origin); // MUST BE ORIGIN STRING FOR CREDENTIALS
        } else {
            console.log("CORS Rejected for origin:", origin);
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(cookieParser());

// Debug Middleware - LOG EVERY REQUEST
app.use((req, res, next) => {
    console.log(`>>> ${new Date().toLocaleTimeString()} | ${req.method} ${req.url}`);
    console.log(' - Origin:', req.headers.origin);
    console.log(' - Cookies Received:', Object.keys(req.cookies));
    next();
});

// Routes
app.use('/api/auth', authRoutes);

// Catch-all for 404s (Debugging)
app.use((req, res) => {
    console.log(`!!! 404 Not Found: ${req.method} ${req.url}`);
    res.status(404).json({ message: `Route ${req.url} not found on this server.` });
});

// Database Connection
mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB Connection Error:', err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
