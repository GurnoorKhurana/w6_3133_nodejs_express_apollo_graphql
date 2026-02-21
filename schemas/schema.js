const typeDefs = `#graphql

  type Movie {
    id: ID!
    name: String!
    director_name: String!
    production_house: String!
    release_date: String!
    rating: Float!
  }

  type DeleteResponse {
    success: Boolean!
    message: String!
  }

  type Query {
    # Get all movies
    getAllMovies: [Movie!]!

    # Get movie by ID
    getMovieById(id: ID!): Movie

    # Get movies by director name (using static method)
    getMoviesByDirector(director_name: String!): [Movie!]!
  }

  type Mutation {
    # Insert new movie
    addMovie(
      name: String!
      director_name: String!
      production_house: String!
      release_date: String!
      rating: Float!
    ): Movie!

    # Update movie
    updateMovie(
      id: ID!
      name: String
      director_name: String
      production_house: String
      release_date: String
      rating: Float
    ): Movie!

    # Delete movie by ID
    deleteMovie(id: ID!): DeleteResponse!
  }
`;

export default typeDefs;
