import mongoose, { Document, Schema } from 'mongoose';

export interface IArticle extends Document {
  id_article: number;
  title: string;
  content: string;
  country?: string;
  published_at?: Date;
}

const articleSchema = new Schema<IArticle>({
  id_article: {
    type: Number,
    required: true,
    unique: true,
    auto: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    trim: true
  },
  country: {
    type: String,
    trim: true
  },
  published_at: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Auto-increment id_article
articleSchema.pre('save', async function(next) {
  if (this.isNew) {
    const lastArticle = await mongoose.model('Article').findOne().sort({ id_article: -1 });
    this.id_article = lastArticle ? lastArticle.id_article + 1 : 1;
  }
  next();
});

// Create indexes
articleSchema.index({ title: 1 });
articleSchema.index({ country: 1 });
articleSchema.index({ published_at: -1 });

export default mongoose.model<IArticle>('Article', articleSchema); 