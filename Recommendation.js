const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  careerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Career', required: true },
  matchPercentage: { type: Number, required: true },
  skillGaps: [{ skill: String, current: Number, required: Number, gap: Number, priority: String }],
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recommendation', recommendationSchema);
