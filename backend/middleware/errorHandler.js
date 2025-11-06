/**
 * @typedef {object} Error
 * @property {string} message - Error message
 * @property {number} [statusCode] - HTTP status code
 */

/**
 * Error handling middleware function
 * @param {Error} err - Error object
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next function
 */
function errorHandler(err, req, res, next) {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    res.status(statusCode).json({
        error: message,
    });
}

module.exports = errorHandler;