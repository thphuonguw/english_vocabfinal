import mongoose, { Document, Schema } from 'mongoose';

export interface IUserVocabProgress extends Document {
  id: number;
  id_user: number;
  id_word: number;
  is_learned: boolean;
  progress: number; // 0–100
  last_review?: Date;
  user?: any;
  word?: any;
}

const userVocabProgressSchema = new Schema<IUserVocabProgress>({
  id: {
    type: Number,
    required: true,
    unique: true,
    auto: true
  },
  id_user: {
    type: Number,
    required: [true, 'User ID is required'],
    ref: 'User'
  },
  id_word: {
    type: Number,
    required: [true, 'Word ID is required'],
    ref: 'Vocabulary'
  },
  is_learned: {
    type: Boolean,
    default: false
  },
  progress: {
    type: Number,
    required: [true, 'Progress is required'],
    min: [0, 'Progress must be at least 0'],
    max: [100, 'Progress must be at most 100'],
    default: 0
  },
  last_review: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Auto-increment id
userVocabProgressSchema.pre('save', async function(next) {
  if (this.isNew) {
    const lastProgress = await mongoose.model('UserVocabProgress').findOne().sort({ id: -1 });
    this.id = lastProgress ? lastProgress.id + 1 : 1;
  }
  next();
});

// Virtual populate for user
userVocabProgressSchema.virtual('user', {
  ref: 'User',
  localField: 'id_user',
  foreignField: 'id_user',
  justOne: true
});

// Virtual populate for word
userVocabProgressSchema.virtual('word', {
  ref: 'Vocabulary',
  localField: 'id_word',
  foreignField: 'id_word',
  justOne: true
});

// Ensure virtuals are serialized
userVocabProgressSchema.set('toJSON', { virtuals: true });
userVocabProgressSchema.set('toObject', { virtuals: true });

// Create indexes
userVocabProgressSchema.index({ id_user: 1, id_word: 1 }, { unique: true });
userVocabProgressSchema.index({ id_user: 1, is_learned: 1 });
userVocabProgressSchema.index({ last_review: -1 });

export default mongoose.model<IUserVocabProgress>('UserVocabProgress', userVocabProgressSchema); 