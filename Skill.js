const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  skillName: { type: String, required: true },
  skillLevel: { type: Number, min: 0, max: 100, required: true },
  category: { type: String, enum: ['Technical', 'Soft', 'Aptitude'], required: true }
});

skillSchema.index({ userId: 1, skillName: 1 }, { unique: true });
module.exports = mongoose.model('Skill', skillSchema);
