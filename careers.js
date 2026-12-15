const router = require('express').Router();
const Career = require('../models/Career');
const Skill = require('../models/Skill');
const Assessment = require('../models/Assessment');
const Recommendation = require('../models/Recommendation');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', async (req, res) => res.json(await Career.find().sort({ title:1 }).lean()));
router.get('/:id', async (req, res) => {
  const career = await Career.findById(req.params.id).lean();
  if (!career) return res.status(404).json({ message:'Career not found' });
  res.json(career);
});
router.post('/recommendations', async (req, res, next) => {
  try {
    const careers = await Career.find().lean();
    const [skills, assessments, profileSkills] = await Promise.all([
      Skill.find({ userId:req.user._id }).lean(),
      Assessment.find({ userId:req.user._id }).sort({ completedAt:-1 }).lean(),
      Skill.find({ userId:req.user._id }).lean()
    ]);
    const averageAssessment = assessments.length ? Math.round(assessments.reduce((sum,a)=>sum+a.score,0)/assessments.length) : 40;
    const skillsMap = Object.fromEntries(skills.map(s => [s.skillName.toLowerCase(), s.skillLevel]));
    const interestText = `${(req.user.interests||[]).join(' ')} ${req.user.careerGoals||''}`.toLowerCase();
    const recommendations = [];

    for (const career of careers) {
      let skillTotal = 0;
      const gaps = career.requiredSkills.map(required => {
        const key = required.skill.toLowerCase();
        let current = skillsMap[key] ?? averageAssessment;
        if (key.includes('analytical') || key.includes('communication') || key.includes('leadership')) {
          const matching = profileSkills.find(s => s.skillName.toLowerCase().includes(key.split(' ')[0]));
          if (matching) current = matching.skillLevel;
        }
        const gap = Math.max(0, required.level - current);
        skillTotal += Math.max(0, 100 - gap);
        return { skill:required.skill, current, required:required.level, gap, priority:gap >= 35?'High':gap >= 15?'Medium':'Low' };
      });
      const skillMatch = career.requiredSkills.length ? skillTotal / career.requiredSkills.length : averageAssessment;
      const titleText = career.title.toLowerCase();
      const interestMatch = interestText && (interestText.includes(titleText) || titleText.split(' ').some(word => word.length>3 && interestText.includes(word))) ? 15 : 0;
      const matchPercentage = Math.round(Math.min(100, (skillMatch * 0.75) + (averageAssessment * 0.15) + interestMatch));
      const rec = await Recommendation.findOneAndUpdate(
        { userId:req.user._id, careerId:career._id },
        { matchPercentage, skillGaps:gaps, generatedAt:new Date() },
        { upsert:true, new:true }
      );
      recommendations.push({ ...career, matchPercentage, skillGaps:gaps, recommendationId:rec._id });
    }
    recommendations.sort((a,b)=>b.matchPercentage-a.matchPercentage);
    res.json(recommendations);
  } catch (error) { next(error); }
});
module.exports = router;
