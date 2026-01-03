import mongoose from 'mongoose';

const PremiumAccessSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  hasAccess: { type: Boolean, default: false },
  upiRef: { type: String },
  date: { type: Date, default: Date.now }
});

export default mongoose.model('PremiumAccess', PremiumAccessSchema);
