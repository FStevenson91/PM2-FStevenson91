const submitForm = require("./form.js");
const getMovies = require ("./getMovies");

getMovies("http://localhost:3000/movies");



document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('form');
    form.addEventListener('submit', submitForm);
});