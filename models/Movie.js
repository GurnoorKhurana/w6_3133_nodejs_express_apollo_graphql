import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Movie name is required'],
      trim: true
    },
    director_name: {
      type: String,
      required: [true, 'Director name is required'],
      trim: true
    },
    production_house: {
      type: String,
      required: [true, 'Production house is required'],
      trim: true
    },
    release_date: {
      type: String,
      required: [true, 'Release date is required']
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [0, 'Rating must be at least 0'],
      max: [10, 'Rating must be at most 10']
    }
  },
  { timestamps: true }
);

// Static method to find movies by director name
movieSchema.statics.findByDirector = function (director_name) {
  return this.find({ director_name: { $regex: director_name, $options: 'i' } });
};

const Movie = mongoose.model('Movie', movieSchema);

export default Movie;
