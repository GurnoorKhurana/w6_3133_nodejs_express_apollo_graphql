import Movie from '../models/Movie.js';

const resolvers = {
  Query: {
    // Get all movies
    getAllMovies: async () => {
      const movies = await Movie.find();
      return movies.map((m) => ({ ...m._doc, id: m._id }));
    },

    // Get movie by ID
    getMovieById: async (_, { id }) => {
      const movie = await Movie.findById(id);
      if (!movie) throw new Error(`Movie with id ${id} not found`);
      return { ...movie._doc, id: movie._id };
    },

    // Get movies by director name using static method
    getMoviesByDirector: async (_, { director_name }) => {
      const movies = await Movie.findByDirector(director_name);
      if (!movies.length)
        throw new Error(`No movies found for director: ${director_name}`);
      return movies.map((m) => ({ ...m._doc, id: m._id }));
    }
  },

  Mutation: {
    // Insert new movie
    addMovie: async (_, args) => {
      const { name, director_name, production_house, release_date, rating } = args;

      if (rating < 0 || rating > 10) {
        throw new Error('Rating must be between 0 and 10');
      }

      const movie = new Movie({
        name,
        director_name,
        production_house,
        release_date,
        rating
      });

      await movie.save();
      return { ...movie._doc, id: movie._id };
    },

    // Update movie
    updateMovie: async (_, { id, ...updates }) => {
      const movie = await Movie.findById(id);
      if (!movie) throw new Error(`Movie with id ${id} not found`);

      if (updates.rating !== undefined && (updates.rating < 0 || updates.rating > 10)) {
        throw new Error('Rating must be between 0 and 10');
      }

      const updatedMovie = await Movie.findByIdAndUpdate(
        id,
        { $set: updates },
        { new: true, runValidators: true }
      );

      return { ...updatedMovie._doc, id: updatedMovie._id };
    },

    // Delete movie by ID
    deleteMovie: async (_, { id }) => {
      const movie = await Movie.findById(id);
      if (!movie) throw new Error(`Movie with id ${id} not found`);

      await Movie.findByIdAndDelete(id);
      return { success: true, message: `Movie "${movie.name}" deleted successfully` };
    }
  }
};

export default resolvers;
