const form = document.querySelector('#search-form');
const search_input = document.querySelector('#search-input');
const movieContainer = document.querySelector('.container');


const showMovies = (movies) => {
    movieContainer.innerHTML = '';
    movies.forEach((movie) => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');
        movieCard.innerHTML = `
        <img src = "${movie.Poster}" alt= ${movie.Title}>
        <div class="movie-info">
        <h3>${movie.Title}</h3>
        <p>${movie.Year}</p>
        </div>
        `
        movieContainer.append(movieCard)
    })

}


const fetchMovie = async (query) => {
    movieContainer.innerHTML = `<h2 class="Error-text" >Loading... 🔄</h2>`;
    const url = `https://www.omdbapi.com/?apikey=406bd096&s=${query}`;
    const response = await fetch(url)
    const data = await response.json();
    if (data.Response === "False") {
        movieContainer.innerHTML = `<h2 class="Error-text">No movies found! 😢</h2>`;
        return
    }
    showMovies(data.Search)
}


form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = search_input.value;
    fetchMovie(input)
})

