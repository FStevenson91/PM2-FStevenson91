const axios = require("axios");

const renderMovies = require ("./renderMovies")

// function getMovies1(url) {
//     $.get(url).done((response)=>{
//         renderMovies(response);
        
//     })
// }

function getMovies(url) {
    console.info("LLamando desde axios");
    axios.get(url)
    .then(response=>{
        console.info("Recibiendo data desde axios");
        renderMovies(response.data.data);
    })
    .catch(error=>{
        console.error(error);
    });
    console.info("Después de axios");
}

module.exports = getMovies;