import mongoose from 'mongoose';

const translationSchema = new mongoose.Schema(
  {
    language: {
      type: String,
      required: true,
      enum: ['en', 'vi', 'es', 'fr', 'de', 'ja', 'zh'],
    },
    key: {
      type: String,
      required: true,
      trim: true,
    },
    value: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['navigation', 'hero', 'tours', 'contact', 'footer', 'common'],
      default: 'common',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Create a compound index for language and key
translationSchema.index({ language: 1, key: 1 }, { unique: true });
translationSchema.index({ category: 1, language: 1 });

const Translation = mongoose.model('Translation', translationSchema);

export default Translation;
