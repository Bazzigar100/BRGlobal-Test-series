import mongoose from 'mongoose';

const TestResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  testId: { type: String, required: true },
  answers: [Number],
  score: Number,
  date: { type: Date, default: Date.now }
});

export default mongoose.model('TestResult', TestResultSchema);
