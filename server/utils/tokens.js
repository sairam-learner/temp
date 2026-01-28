const jwt = require('jsonwebtoken');

const generateAccessToken = (user) => {
    return jwt.sign(
        { id: user._id, email: user.email },
        process.env.ACCESS_TOKEN_SECRET || 'access_secret',
        { expiresIn: '15m' }
    );
};

const generateRefreshToken = (user) => {
    return jwt.sign(
        { id: user._id, email: user.email },
        process.env.REFRESH_TOKEN_SECRET || 'refresh_secret',
        { expiresIn: '7d' }
    );
};

module.exports = { generateAccessToken, generateRefreshToken };
