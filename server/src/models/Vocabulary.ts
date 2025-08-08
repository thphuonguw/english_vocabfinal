import mongoose, { Document, Schema } from 'mongoose';

export interface IVocabulary extends Document {
  id_word: number;
  word: string;
  meaning: string;
  example?: string;
  CEFR_level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  pronunciation?: string;
  related_words?: string;
  audio_url?: string;
  created_at?: Date;
}

const vocabularySchema = new Schema<IVocabulary>({
  id_word: {
    type: Number,
    required: true,
    unique: true,
    auto: true
  },
  word: {
    type: String,
    required: [true, 'Word is required'],
    unique: true,
    trim: true,
    lowercase: true
  },
  meaning: {
    type: String,
    required: [true, 'Meaning is required'],
    trim: true
  },
  example: {
    type: String,
    trim: true
  },
  CEFR_level: {
    type: String,
    required: [true, 'CEFR level is required'],
    enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    default: 'A1'
  },
  pronunciation: {
    type: String,
    trim: true
  },
  related_words: {
    type: String,
    trim: true
  },
  audio_url: {
    type: String
  },
  created_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Auto-increment id_word
vocabularySchema.pre('save', async function(next) {
  if (this.isNew) {
    const lastWord = await mongoose.model('Vocabulary').findOne().sort({ id_word: -1 });
    this.id_word = lastWord ? lastWord.id_word + 1 : 1;
  }
  next();
});

// Create indexes for better query performance (only if not already defined in schema)
if (!vocabularySchema.indexes().some(index => Object.keys(index[0])[0] === 'word')) {
  vocabularySchema.index({ word: 1 });
}
if (!vocabularySchema.indexes().some(index => Object.keys(index[0])[0] === 'CEFR_level')) {
  vocabularySchema.index({ CEFR_level: 1 });
}
if (!vocabularySchema.indexes().some(index => Object.keys(index[0])[0] === 'related_words')) {
  vocabularySchema.index({ related_words: 1 });
}

export default mongoose.model<IVocabulary>('Vocabulary', vocabularySchema);
