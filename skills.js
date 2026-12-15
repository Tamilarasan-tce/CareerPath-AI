const router = require('express').Router();
const Skill = require('../models/Skill');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', async (req, res) => res.json(await Skill.find({ userId:req.user._id }).sort({ skillName:1 }).lean()));
router.post('/', async (req, res, next) => {
  try {
    const { skillName, skillLevel, category } = req.body;
    if (!skillName || skillLevel === undefined || !category) return res.status(400).json({ message:'Skill name, level, and category are required' });
    const skill = await Skill.findOneAndUpdate(
      { userId:req.user._id, skillName },
      { $set:{ skillLevel, category } },
      { upsert:true, new:true, runValidators:true }
    );
    res.status(201).json(skill);
  } catch (error) { next(error); }
});
router.put('/:id', async (req, res, next) => {
  try {
    const skill = await Skill.findOneAndUpdate({ _id:req.params.id, userId:req.user._id }, req.body, { new:true, runValidators:true });
    if (!skill) return res.status(404).json({ message:'Skill not found' });
    res.json(skill);
  } catch (error) { next(error); }
});
module.exports = router;
