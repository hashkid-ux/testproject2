/**
 * @file Health check endpoint routes
 * @module routes/health
 */

const express = require('express');
const { body, validationResult } = require('express-validator');

const router = express.Router();

/**
 * GET /health - Health check endpoint
 * @route GET /health
 * @group Health - Health check operations
 * @returns {object} 200 - Health check response
 * @returns {Error} 500 - Internal server error
 */
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

/**
 * POST /health - Health check endpoint (not implemented)
 * @route POST /health
 * @group Health - Health check operations
 * @returns {Error} 405 - Method not allowed
 */
router.post('/health', (req, res) => {
  res.status(405).json({ error: 'Method not allowed' });
});

/**
 * PUT /health - Health check endpoint (not implemented)
 * @route PUT /health
 * @group Health - Health check operations
 * @returns {Error} 405 - Method not allowed
 */
router.put('/health', (req, res) => {
  res.status(405).json({ error: 'Method not allowed' });
});

/**
 * DELETE /health - Health check endpoint (not implemented)
 * @route DELETE /health
 * @group Health - Health check operations
 * @returns {Error} 405 - Method not allowed
 */
router.delete('/health', (req, res) => {
  res.status(405).json({ error: 'Method not allowed' });
});

/**
 * Error handling middleware
 */
router.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = router;