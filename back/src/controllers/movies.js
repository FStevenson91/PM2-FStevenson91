const movieService = require("../services/index");

const getHandler = async (_req, res) => {
    const movies = await movieService.getMovies();
   
    res.status(200).json({ data: movies });

}
const postHandler = async (req, res) => {

    
    const { body } = req;

    const movie = await movieService.createMovie(body);


    res.status(201).json({ data: "Película creada" });

}
const putHandler = (req, res) => {

    res.send("Movies put");

}

module.exports = {
    getHandler,
    postHandler,
    putHandler
}