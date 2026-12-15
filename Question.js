const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  category: { type: String, required: true, enum: ['Technical Skills', 'Soft Skills', 'Aptitude'] },
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true, select: false },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  explanation: { type: String, default: '' }
});

questionSchema.index({ category: 1 });
module.exports = mongoose.model('Question', questionSchema);
