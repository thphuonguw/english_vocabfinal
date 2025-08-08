import mongoose, { Document, Schema } from 'mongoose';

export interface IFlashcard extends Document {
  id_flashcard: number;
  id_word: number;
  word?: any; // optional population
}

const flashcardSchema = new Schema<IFlashcard>({
  id_flashcard: {
    type: Number,
    required: true,
    unique: true,
    auto: true
  },
  id_word: {
    type: Number,
    required: [true, 'Word ID is required'],
    ref: 'Vocabulary'
  }
}, {
  timestamps: true
});

// Auto-increment id_flashcard
flashcardSchema.pre('save', async function(next) {
  if (this.isNew) {
    const lastFlashcard = await mongoose.model('Flashcard').findOne().sort({ id_flashcard: -1 });
    this.id_flashcard = lastFlashcard ? lastFlashcard.id_flashcard + 1 : 1;
  }
  next();
});

// Virtual populate for word
flashcardSchema.virtual('word', {
  ref: 'Vocabulary',
  localField: 'id_word',
  foreignField: 'id_word',
  justOne: true
});

// Ensure virtuals are serialized
flashcardSchema.set('toJSON', { virtuals: true });
flashcardSchema.set('toObject', { virtuals: true });

export default mongoose.model<IFlashcard>('Flashcard', flashcardSchema); 