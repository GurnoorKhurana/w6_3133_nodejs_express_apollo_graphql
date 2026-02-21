# Lab 05 – GraphQL with Apollo Server
**Student:** Gurnoor Khurana | **Student ID:** 101505641
**Course:** COMP 3133 – Full Stack Development II

---

## Overview
A Movie Management System built with Node.js, Express, Apollo Server (GraphQL) and MongoDB.

## Tech Stack
- **Node.js** + **Express**
- **Apollo Server v4** (GraphQL)
- **MongoDB** + **Mongoose**

## Setup

```bash
npm install
npm start
```
Server runs at: `http://localhost:4000/graphql`

## GraphQL Operations

### Queries
- `getAllMovies` – Get all movies
- `getMovieById(id)` – Get movie by ID
- `getMoviesByDirector(director_name)` – Get movies by director (static method)

### Mutations
- `addMovie(...)` – Insert new movie
- `updateMovie(id, ...)` – Update movie
- `deleteMovie(id)` – Delete movie by ID

## Sample Data
See `Sample_Movies_Records.json` for test data.
