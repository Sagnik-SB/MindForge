const db = require('../config/db.config');

class QuizResult {
    static async create(userId, score, total, timeTaken) {
        const [result] = await db.execute(
            'INSERT INTO quiz_results (user_id, score, total_questions, time_taken) VALUES (?, ?, ?, ?)',
            [userId, score, total, timeTaken]
        );
        return result.insertId;
    }

    static async findByUserId(userId) {
        const [rows] = await db.execute('SELECT * FROM quiz_results WHERE user_id = ? ORDER BY created_at DESC', [userId]);
        return rows;
    }
}

class TypingResult {
    static async create(userId, wpm, accuracy) {
        const [result] = await db.execute(
            'INSERT INTO typing_results (user_id, wpm, accuracy) VALUES (?, ?, ?)',
            [userId, wpm, accuracy]
        );
        return result.insertId;
    }

    static async findByUserId(userId) {
        const [rows] = await db.execute('SELECT * FROM typing_results WHERE user_id = ? ORDER BY created_at DESC', [userId]);
        return rows;
    }
}

module.exports = { QuizResult, TypingResult };
