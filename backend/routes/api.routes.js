const express = require('express');
const authController = require('../controllers/auth.controller');
const resultController = require('../controllers/result.controller');
const { verifyToken } = require('../middleware/auth.middleware');

const router = express.Router();

// Auth Routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Quiz Routes
router.post('/quiz', verifyToken, resultController.submitQuiz);
router.get('/quiz', verifyToken, resultController.getQuizHistory);

// Typing Routes
router.post('/typing', verifyToken, resultController.submitTyping);
router.get('/typing', verifyToken, resultController.getTypingHistory);

module.exports = router;
