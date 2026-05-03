import mongoose from 'mongoose';

const tourSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Tour name is required'],
      trim: true,
      minlength: [3, 'Tour name must be at least 3 characters'],
      maxlength: [100, 'Tour name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Tour description is required'],
      minlength: [10, 'Description must be at least 10 characters'],
    },
    shortDescription: {
      type: String,
      maxlength: [200, 'Short description cannot exceed 200 characters'],
    },
    location: {
      type: String,
      required: [true, 'Tour location is required'],
      trim: true,
    },
    duration: {
      days: {
        type: Number,
        required: [true, 'Duration in days is required'],
        min: [1, 'Duration must be at least 1 day'],
      },
      nights: {
        type: Number,
        min: 0,
      },
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Moderate', 'Challenging'],
      default: 'Moderate',
    },
    price: {
      type: Number,
      required: [true, 'Tour price is required'],
      min: [0, 'Price cannot be negative'],
    },
    groupSize: {
      min: {
        type: Number,
        default: 2,
      },
      max: {
        type: Number,
        required: true,
      },
    },
    highlights: {
      type: [String],
      validate: {
        validator: function(v) {
          return v.length > 0;
        },
        message: 'At least one highlight is required',
      },
    },
    activities: {
      type: [String],
      default: [],
    },
    accommodation: {
      type: String,
      enum: ['Budget', 'Standard', 'Luxury'],
      default: 'Standard',
    },
    meals: {
      included: {
        type: [String],
        default: ['Breakfast', 'Lunch', 'Dinner'],
      },
      dietary: String,
    },
    includedServices: {
      type: [String],
      default: [],
    },
    excludedServices: {
      type: [String],
      default: [],
    },
    seasonAvailable: {
      type: [String],
      default: ['All Year'],
    },
    image: {
      url: String,
      alt: String,
    },
    gallery: [{
      url: String,
      alt: String,
    }],
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    maxBookings: {
      type: Number,
      default: 100,
    },
    bookingsCount: {
      type: Number,
      default: 0,
      min: 0,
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

// Index for common queries
tourSchema.index({ location: 1, difficulty: 1 });
tourSchema.index({ isActive: 1, createdAt: -1 });

const Tour = mongoose.model('Tour', tourSchema);

export default Tour;
