const router = require('express').Router();
const User = require('../models/User');
const Question = require('../models/Question');
const Assessment = require('../models/Assessment');
const Career = require('../models/Career');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);
router.get('/users', async (req, res) => res.json(await User.find().select('-password').sort({ createdAt:-1 }).lean()));
router.get('/questions', async (req, res) => res.json(await Question.find().select('+correctAnswer').sort({ category:1 }).lean()));
router.post('/questions', async (req, res, next) => {
  try { res.status(201).json(await Question.create(req.body)); } catch (error) { next(error); }
});
router.put('/questions/:id', async (req, res, next) => {
  try {
    const question = await Question.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true });
    if (!question) return res.status(404).json({ message:'Question not found' });
    res.json(question);
  } catch (error) { next(error); }
});
router.delete('/questions/:id', async (req, res) => {
  const question = await Question.findByIdAndDelete(req.params.id);
  if (!question) return res.status(404).json({ message:'Question not found' });
  res.json({ message:'Question deleted' });
});
router.get('/statistics', async (req, res) => {
  const [users, assessments, questions, careers] = await Promise.all([
    User.countDocuments(), Assessment.countDocuments(), Question.countDocuments(), Career.countDocuments()
  ]);
  const byCategory = await Assessment.aggregate([{ $group:{ _id:'$category', count:{ $sum:1 }, averageScore:{ $avg:'$score' } } }, { $sort:{ count:-1 } }]);
  res.json({ users, assessments, questions, careers, byCategory });
});
router.post('/careers', async (req, res, next) => {
  try { res.status(201).json(await Career.create(req.body)); } catch (error) { next(error); }
});
router.put('/careers/:id', async (req, res, next) => {
  try {
    const career = await Career.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true });
    if (!career) return res.status(404).json({ message:'Career not found' });
    res.json(career);
  } catch (error) { next(error); }
});
router.delete('/careers/:id', async (req, res) => {
  const career = await Career.findByIdAndDelete(req.params.id);
  if (!career) return res.status(404).json({ message:'Career not found' });
  res.json({ message:'Career deleted' });
});
module.exports = router;
