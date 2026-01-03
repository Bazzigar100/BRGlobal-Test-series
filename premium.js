import express from 'express';
import PremiumAccess from '../models/PremiumAccess.js';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();
const JWT_SECRET = 'your_jwt_secret';

// Middleware to verify JWT
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Check premium access
router.get('/check', auth, async (req, res) => {
  const userId = req.user.id;
  const access = await PremiumAccess.findOne({ userId });
  res.json({ hasAccess: !!(access && access.hasAccess) });
});

// Grant premium access (auto if transaction id is '100')
router.post('/grant', auth, async (req, res) => {
  const userId = req.user.id;
  const { upiRef } = req.body;
  if (upiRef === '100') {
    let access = await PremiumAccess.findOne({ userId });
    if (!access) access = new PremiumAccess({ userId });
    access.hasAccess = true;
    access.upiRef = upiRef;
    await access.save();
    // Also update user premium badge
    await User.findByIdAndUpdate(userId, { isPremium: true });
    return res.json({ success: true, badge: true });
  }
  res.status(400).json({ error: 'Invalid transaction ID' });
});

export default router;
