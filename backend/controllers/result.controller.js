const { QuizResult, TypingResult } = require('../models/result.model');

// Quiz Controllers
exports.submitQuiz = async (req, res) => {
    try {
        const { score, total, timeTaken } = req.body;
        await QuizResult.create(req.userId, score, total, timeTaken);
        res.status(201).send({ message: "Quiz result saved." });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getQuizHistory = async (req, res) => {
    try {
        const history = await QuizResult.findByUserId(req.userId);
        res.status(200).send(history);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// Typing Controllers
exports.submitTyping = async (req, res) => {
    try {
        const { wpm, accuracy } = req.body;
        await TypingResult.create(req.userId, wpm, accuracy);
        res.status(201).send({ message: "Typing result saved." });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTypingHistory = async (req, res) => {
    try {
        const history = await TypingResult.findByUserId(req.userId);
        res.status(200).send(history);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
