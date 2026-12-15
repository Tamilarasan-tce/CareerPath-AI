const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  requiredSkills: [{ skill: String, level: Number }],
  recommendedCourses: [String],
  projects: [String],
  futureLearning: [String]
});

module.exports = mongoose.model('Career', careerSchema);
