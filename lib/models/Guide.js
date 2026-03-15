import mongoose from 'mongoose';

const GuideSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this guide.'],
    maxlength: [100, 'Title cannot be more than 100 characters'],
  },
  slug: {
    type: String,
    required: [true, 'Please provide a slug for this guide.'],
    unique: true,
  },
  category: {
    type: String,
    required: [true, 'Please provide a category.'],
  },
  author: {
    type: String,
    required: [true, 'Please provide an author name.'],
  },
  excerpt: {
    type: String,
    required: [true, 'Please provide an excerpt.'],
  },
  content: {
    type: String,
    required: [true, 'Please provide content for this guide.'],
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL.'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Guide || mongoose.model('Guide', GuideSchema);
