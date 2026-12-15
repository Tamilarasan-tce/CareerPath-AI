const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false });
const sign = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

router.post('/register', limiter, async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword, education, fieldOfStudy, interests, careerGoals } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email, and password are required' });
    if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
    if (await User.exists({ email: email.toLowerCase() })) return res.status(409).json({ message: 'Email is already registered' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), education, fieldOfStudy, interests: interests || [], careerGoals });
    res.status(201).json({ token: sign(user._id), user: { id:user._id, name:user.name, email:user.email, role:user.role, education:user.education, fieldOfStudy:user.fieldOfStudy, interests:user.interests, careerGoals:user.careerGoals } });
  } catch (error) { next(error); }
});

router.post('/login', limiter, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: sign(user._id), user: { id:user._id, name:user.name, email:user.email, role:user.role, education:user.education, fieldOfStudy:user.fieldOfStudy, interests:user.interests, careerGoals:user.careerGoals } });
  } catch (error) { next(error); }
});

router.get('/me', protect, (req, res) => res.json({ id:req.user._id, name:req.user.name, email:req.user.email, role:req.user.role, education:req.user.education, fieldOfStudy:req.user.fieldOfStudy, interests:req.user.interests, careerGoals:req.user.careerGoals }));
module.exports = router;
