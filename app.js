const movies = [
    { title: "Interstellar", genre: "Sci-Fi", img: "https://via.placeholder.com/180x250?text=Interstellar" },
    { title: "Inception", genre: "Action", img: "https://via.placeholder.com/180x250?text=Inception" },
    { title: "The Dark Knight", genre: "Crime", img: "https://via.placeholder.com/180x250?text=The+Dark+Knight" },
    { title: "Parasite", genre: "Drama", img: "https://via.placeholder.com/180x250?text=Parasite" },
    { title: "Avengers", genre: "Fantasy", img: "https://via.placeholder.com/180x250?text=Avengers" },
    { title: "Joker", genre: "Thriller", img: "https://via.placeholder.com/180x250?text=Joker" },
    { title: "Your Name", genre: "Anime", img: "https://via.placeholder.com/180x250?text=Your+Name" } // Added variety
];

document.addEventListener('DOMContentLoaded', () => {
    const movieGrid = document.getElementById('movieGrid');
    const featuredTitle = document.getElementById('featuredTitle');
    const featuredDesc = document.getElementById('featuredDesc');
    const searchBar = document.getElementById('searchBar');

    // Set Hero Content
    if (featuredTitle && featuredDesc) {
        featuredTitle.textContent = "Stranger Things";
        featuredDesc.textContent = "When a young boy vanishes, a small town uncovers a mystery involving secret experiments and terrifying supernatural forces.";
    }

    // Render Movie Cards
    function displayMovies(movieList) {
        if (!movieGrid) return;
        
        movieGrid.innerHTML = "";
        
        if (movieList.length === 0) {
            movieGrid.innerHTML = "<p style='grid-column: 1/-1; text-align: center;'>No movies found.</p>";
            return;
        }

        movieList.forEach(movie => {
            const card = document.createElement('div');
            card.classList.add('movie-card');
            card.innerHTML = `
                <img src="${movie.img}" alt="${movie.title}" loading="lazy">
                <div class="movie-info">
                    <h3>${movie.title}</h3>
                    <p>${movie.genre}</p>
                </div>
            `;
            movieGrid.appendChild(card);
        });
    }

    // Search functionality
    if (searchBar) {
        searchBar.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            const filtered = movies.filter(m => 
                m.title.toLowerCase().includes(searchTerm) || 
                m.genre.toLowerCase().includes(searchTerm)
            );
            displayMovies(filtered);
        });
    }

    displayMovies(movies);
});