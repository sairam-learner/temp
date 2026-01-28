const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { generateAccessToken, generateRefreshToken } = require('../utils/tokens');
const router = express.Router();

const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || 'refresh_secret';

// Helper to set cookie
const setRefreshTokenCookie = (res, token) => {
    res.cookie('jwt', token, {
        httpOnly: true,
        secure: false, // FORCE FALSE for localhost development
        sameSite: 'Lax', // Lax allows cookie to be sent on top-level navigations and is generally safer for details
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
};

// Register
router.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });

        await newUser.save();

        const accessToken = generateAccessToken(newUser);
        const refreshToken = generateRefreshToken(newUser);

        setRefreshTokenCookie(res, refreshToken);

        res.status(201).json({
            user: { id: newUser._id, email: newUser.email, firstName: newUser.firstName },
            accessToken
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        setRefreshTokenCookie(res, refreshToken);

        res.json({
            user: { id: user._id, email: user.email, firstName: user.firstName },
            accessToken
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Refresh Token
router.get('/refresh', async (req, res) => {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401);

    const refreshToken = cookies.jwt;

    jwt.verify(refreshToken, REFRESH_SECRET, async (err, decoded) => {
        if (err) return res.sendStatus(403);

        // Ideally verify user exists in DB too
        const foundUser = await User.findById(decoded.id);
        if (!foundUser) return res.sendStatus(401);

        const accessToken = generateAccessToken(foundUser);

        // Rotation? Usually we'd check if token is reused, but for now simple refresh
        res.json({
            user: { id: foundUser._id, email: foundUser.email, firstName: foundUser.firstName },
            accessToken
        });
    });
});

// Logout
router.post('/logout', (req, res) => {
    res.clearCookie('jwt', {
        httpOnly: true,
        sameSite: 'Lax',
        secure: false
    });
    res.json({ message: 'Cookie cleared' });
});

module.exports = router;
