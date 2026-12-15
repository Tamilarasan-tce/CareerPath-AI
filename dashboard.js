const router = require('express').Router();
const Assessment = require('../models/Assessment');
const Skill = require('../models/Skill');
const Recommendation = require('../models/Recommendation');
const Career = require('../models/Career');
const { protect } = require('../middleware/auth');

router.get('/', protect, async (req, res) => {
  const [assessments, skills, recommendations] = await Promise.all([
    Assessment.find({ userId:req.user._id }).sort({ completedAt:-1 }).lean(),
    Skill.find({ userId:req.user._id }).lean(),
    Recommendation.find({ userId:req.user._id }).populate('careerId').sort({ matchPercentage:-1 }).limit(5).lean()
  ]);
  const average = assessments.length ? Math.round(assessments.reduce((sum,a)=>sum+a.score,0)/assessments.length) : 0;
  const technical = assessments.filter(a=>a.category==='Technical Skills');
  const soft = assessments.filter(a=>a.category==='Soft Skills');
  const technicalScore = technical.length ? Math.round(technical.reduce((sum,a)=>sum+a.score,0)/technical.length) : 0;
  const softScore = soft.length ? Math.round(soft.reduce((sum,a)=>sum+a.score,0)/soft.length) : 0;
  res.json({
    averageScore:average,
    technicalScore,
    softScore,
    careerReadiness:average,
    skills,
    recentAssessments:assessments.slice(0,5),
    recommendations:recommendations.map(r=>({ career:r.careerId, matchPercentage:r.matchPercentage, skillGaps:r.skillGaps }))
  });
});
module.exports = router;
