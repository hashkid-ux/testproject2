const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
router.post(
  '/register',
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('password').trim().isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Registration logic here
    res.status(201).json({ message: 'User registered successfully' });
  }
);

/**
 * @route POST /api/auth/login
 * @description Login a user
 * @access Public
 */
router.post(
  '/login',
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('password').trim().notEmpty().withMessage('Password is required'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Login logic here
    res.status(200).json({ message: 'User logged in successfully' });
  }
);

/**
 * @route POST /api/auth/logout
 * @description Logout a user
 * @access Private
 */
router.post('/logout', (req, res) => {
  // Logout logic here
  res.status(200).json({ message: 'User logged out successfully' });
});

module.exports = router;