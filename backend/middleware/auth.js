/**
 * @typedef {Object} AuthRequest
 * @property {string} headers
 */

/**
 * @typedef {Object} AuthResponse
 * @property {Function} status
 * @property {Function} json
 */

/**
 * @typedef {Function} NextFunction
 */

/**
 * Middleware to authenticate requests using JWT.
 * 
 * @param {AuthRequest} req - Express request object.
 * @param {AuthResponse} res - Express response object.
 * @param {NextFunction} next - Next middleware function.
 */
const auth = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const decoded = require('jsonwebtoken').verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(400).json({ message: 'Invalid token.' });
    }
};

module.exports = auth;