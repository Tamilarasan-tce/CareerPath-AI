const router = require('express').Router();
const mongoose = require('mongoose');
const Question = require('../models/Question');
const Assessment = require('../models/Assessment');
const Skill = require('../models/Skill');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/questions', async (req, res) => {
  const category = req.query.category;
  const filter = category && category !== 'All' ? { category } : {};
  const questions = await Question.find(filter).select('-correctAnswer').limit(30).lean();
  res.json(questions.map(q => ({ id:q._id, category:q.category, question:q.question, options:q.options, difficulty:q.difficulty })));
});

router.post('/submit', async (req, res, next) => {
  try {
    const { category, answers, durationSeconds } = req.body;
    if (!category || !Array.isArray(answers)) return res.status(400).json({ message: 'Category and answers are required' });
    const ids = answers.map(a => a.questionId).filter(Boolean);
    const questions = await Question.find({ _id: { $in: ids } }).select('+correctAnswer');
    let correctAnswers = 0;
    const scored = answers.map(answer => {
      const question = questions.find(q => q._id.toString() === answer.questionId);
      if (!question) return null;
      const correct = question.correctAnswer === answer.selectedOption;
      if (correct) correctAnswers++;
      return { questionId:question._id, selectedOption:answer.selectedOption, correct };
    }).filter(Boolean);
    const totalQuestions = scored.length;
    const score = totalQuestions ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
    const assessment = await Assessment.create({ userId:req.user._id, category, answers:scored, totalQuestions, correctAnswers, score });

    const skillCategory = category === 'Technical Skills' ? 'Technical' : category === 'Soft Skills' ? 'Soft' : 'Aptitude';
    await Promise.all(scored.map(async answer => {
      const question = questions.find(q => q._id.equals(answer.questionId));
      if (!question) return;
      const skillName = question.category === 'Technical Skills' ? 'Programming Fundamentals' : question.category === 'Soft Skills' ? 'Communication' : 'Analytical Thinking';
      await Skill.findOneAndUpdate(
        { userId:req.user._id, skillName },
        { $set:{ skillLevel: score, category:skillCategory } },
        { upsert:true, new:true }
      );
    }));
    res.status(201).json({ id:assessment._id, category, score, correctAnswers, totalQuestions, completedAt:assessment.completedAt });
  } catch (error) { next(error); }
});

router.get('/history', async (req, res) => {
  const history = await Assessment.find({ userId:req.user._id }).sort({ completedAt:-1 }).lean();
  res.json(history);
});

router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message:'Invalid assessment id' });
  const assessment = await Assessment.findOne({ _id:req.params.id, userId:req.user._id }).lean();
  if (!assessment) return res.status(404).json({ message:'Assessment not found' });
  res.json(assessment);
});
module.exports = router;
