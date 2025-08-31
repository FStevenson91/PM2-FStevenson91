function renderMovies(movies) {
    const container = document.getElementById('movies-container');
    
  
    movies.map(movie => {
       
        const card = document.createElement('div');
       
        card.classList.add('movie-card');
      
            
            const title = document.createElement('h3');
            title.textContent = movie.title;
            
            const year = document.createElement('p');
            year.classList.add('year');
            year.textContent = `Año: ${movie.year}`;
            
            const img = document.createElement('img');
            img.src = movie.poster;
            img.alt = movie.title;
            
            const description = document.createElement('p');
            description.textContent = `Director: ${movie.director}`;
            
            const rate = document.createElement('p');
            rate.classList.add('rate');
    rate.textContent = `Rating: ${movie.rate}`;
    
    const genres = document.createElement('div');
    genres.classList.add('genres');
    movie.genre.forEach(g => {
        const genre = document.createElement('span');
        genre.textContent = g;
        genres.appendChild(genre);
    });
    
    const duration = document.createElement('p');
    duration.classList.add('duration');
    duration.textContent = `Duration: ${movie.duration}`;
    
  
    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(year);
    card.appendChild(description);
    card.appendChild(rate);
    card.appendChild(genres);
    card.appendChild(duration);
    
 
    container.appendChild(card);
});



console.log(tempData);

}

module.exports = renderMovies;