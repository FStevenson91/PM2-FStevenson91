const MovieModel = require("../models/Movie.js");

const getMovies = async () => {

  const movies = await MovieModel.find({});
  
  return movies;

}

const createMovie = async (form) => {

  const movie = await MovieModel.create(form);
    
  return movie;

}


module.exports = {
    getMovies,
    createMovie
}