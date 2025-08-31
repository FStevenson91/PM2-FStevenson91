const axios = require('axios');

function submitForm(evt) {


    evt.preventDefault();

    const form = document.getElementById('form');
    
    const movieForm = {
        title: form.title.value,
        year: form.year.value,
        director: form.director.value,
        rate: form.rate.value,
        duration: form.duration.value,
        genre: form.genre.value.split(','),
        poster: form.poster.value
    };

    axios.post('http://localhost:3000/movies', movieForm)
    .then(response => {
        alert(response.data.data);
        form.reset();
    })
    .catch(error => {
        console.error(error);
        alert('An error occurred');
    });
    
}

module.exports = submitForm;