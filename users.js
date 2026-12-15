const router = require('express').Router();
const User = require('../models/User');
const Assessment = require('../models/Assessment');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/profile', async (req, res) => {
  const history = await Assessment.find({ userId:req.user._id }).sort({ completedAt:-1 }).limit(10).lean();
  res.json({ id:req.user._id, name:req.user.name, email:req.user.email, role:req.user.role, education:req.user.education, fieldOfStudy:req.user.fieldOfStudy, interests:req.user.interests, careerGoals:req.user.careerGoals, assessmentHistory:history });
});
router.put('/profile', async (req, res, next) => {
  try {
    const allowed = ['name','education','fieldOfStudy','interests','careerGoals'];
    const update = {};
    allowed.forEach(key => { if (req.body[key] !== undefined) update[key] = req.body[key]; });
    const user = await User.findByIdAndUpdate(req.user._id, update, { new:true, runValidators:true });
    res.json({ id:user._id, name:user.name, email:user.email, role:user.role, education:user.education, fieldOfStudy:user.fieldOfStudy, interests:user.interests, careerGoals:user.careerGoals });
  } catch (error) { next(error); }
});
module.exports = router;
