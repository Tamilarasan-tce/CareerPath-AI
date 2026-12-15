const router = require('express').Router();
const LearningRoadmap = require('../models/LearningRoadmap');
const Career = require('../models/Career');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', async (req, res) => res.json(await LearningRoadmap.find({ userId:req.user._id }).populate('careerId').sort({ updatedAt:-1 }).lean()));
router.post('/', async (req, res, next) => {
  try {
    const { careerId, tasks } = req.body;
    if (!careerId) return res.status(400).json({ message:'Career is required' });
    const career = await Career.findById(careerId);
    if (!career) return res.status(404).json({ message:'Career not found' });
    const existing = await LearningRoadmap.findOne({ userId:req.user._id, careerId });
    if (existing) return res.json(existing);
    const roadmapTasks = (tasks && tasks.length ? tasks : [
      `Learn ${career.title} fundamentals`,
      ...career.recommendedCourses.slice(0,3).map(course => `Complete: ${course}`),
      ...career.projects.slice(0,2).map(project => `Build: ${project}`)
    ]).map(title => ({ title, completed:false }));
    const roadmap = await LearningRoadmap.create({ userId:req.user._id, careerId, tasks:roadmapTasks });
    res.status(201).json(await roadmap.populate('careerId'));
  } catch (error) { next(error); }
});
router.put('/:id/tasks/:taskId', async (req, res, next) => {
  try {
    const roadmap = await LearningRoadmap.findOne({ _id:req.params.id, userId:req.user._id });
    if (!roadmap) return res.status(404).json({ message:'Roadmap not found' });
    const task = roadmap.tasks.id(req.params.taskId);
    if (!task) return res.status(404).json({ message:'Task not found' });
    task.completed = req.body.completed === true;
    roadmap.completionPercentage = roadmap.tasks.length ? Math.round(roadmap.tasks.filter(t=>t.completed).length / roadmap.tasks.length * 100) : 0;
    roadmap.updatedAt = new Date();
    await roadmap.save();
    res.json(await roadmap.populate('careerId'));
  } catch (error) { next(error); }
});
module.exports = router;
