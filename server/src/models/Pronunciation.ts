import mongoose, { Document, Schema } from 'mongoose';

export interface IPronunciation extends Document {
  id: number;
  user_id: number;
  word_id: number;
  score: number; // 0–100
  evaluated_at?: Date;
  user?: any;
  word?: any;
}

const pronunciationSchema = new Schema<IPronunciation>({
  id: {
    type: Number,
    required: true,
    unique: true,
    auto: true
  },
  user_id: {
    type: Number,
    required: [true, 'User ID is required'],
    ref: 'User'
  },
  word_id: {
    type: Number,
    required: [true, 'Word ID is required'],
    ref: 'Vocabulary'
  },
  score: {
    type: Number,
    required: [true, 'Score is required'],
    min: [0, 'Score must be at least 0'],
    max: [100, 'Score must be at most 100']
  },
  evaluated_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Auto-increment id
pronunciationSchema.pre('save', async function(next) {
  if (this.isNew) {
    const lastPronunciation = await mongoose.model('Pronunciation').findOne().sort({ id: -1 });
    this.id = lastPronunciation ? lastPronunciation.id + 1 : 1;
  }
  next();
});

// Virtual populate for user
pronunciationSchema.virtual('user', {
  ref: 'User',
  localField: 'user_id',
  foreignField: 'id_user',
  justOne: true
});

// Virtual populate for word
pronunciationSchema.virtual('word', {
  ref: 'Vocabulary',
  localField: 'word_id',
  foreignField: 'id_word',
  justOne: true
});

// Ensure virtuals are serialized
pronunciationSchema.set('toJSON', { virtuals: true });
pronunciationSchema.set('toObject', { virtuals: true });

// Create indexes
pronunciationSchema.index({ user_id: 1, word_id: 1 });
pronunciationSchema.index({ evaluated_at: -1 });

export default mongoose.model<IPronunciation>('Pronunciation', pronunciationSchema); 