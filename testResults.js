import express from 'express';
import TestResult from '../models/TestResult.js';

const router = express.Router();

// Save test result
router.post('/', async (req, res) => {
  try {
    const { userId, testId, answers, score } = req.body;
    const result = new TestResult({ userId, testId, answers, score });
    await result.save();
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all results for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const results = await TestResult.find({ userId: req.params.userId });
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
