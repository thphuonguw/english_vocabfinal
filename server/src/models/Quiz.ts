import mongoose, { Document, Schema } from 'mongoose';

export interface IQuiz extends Document {
  id_quizz: number;
  id_user: number;
  id_vocab: number;
  score: number; // 0–100
  taken_at?: Date;
  user?: any;
  vocab?: any;
}

const quizSchema = new Schema<IQuiz>({
  id_quizz: {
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
  id_vocab: {
    type: Number,
    required: [true, 'Vocabulary ID is required'],
    ref: 'Vocabulary'
  },
  score: {
    type: Number,
    required: [true, 'Score is required'],
    min: [0, 'Score must be at least 0'],
    max: [100, 'Score must be at most 100']
  },
  taken_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Auto-increment id_quizz
quizSchema.pre('save', async function(next) {
  if (this.isNew) {
    const lastQuiz = await mongoose.model('Quiz').findOne().sort({ id_quizz: -1 });
    this.id_quizz = lastQuiz ? lastQuiz.id_quizz + 1 : 1;
  }
  next();
});

// Virtual populate for user
quizSchema.virtual('user', {
  ref: 'User',
  localField: 'id_user',
  foreignField: 'id_user',
  justOne: true
});

// Virtual populate for vocab
quizSchema.virtual('vocab', {
  ref: 'Vocabulary',
  localField: 'id_vocab',
  foreignField: 'id_word',
  justOne: true
});

// Ensure virtuals are serialized
quizSchema.set('toJSON', { virtuals: true });
quizSchema.set('toObject', { virtuals: true });

// Create indexes
quizSchema.index({ id_user: 1, id_vocab: 1 });
quizSchema.index({ taken_at: -1 });

export default mongoose.model<IQuiz>('Quiz', quizSchema); 