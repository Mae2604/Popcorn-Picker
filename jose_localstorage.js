// Saves movies so they stay after refresh
function saveMovies() {
    localStorage.setItem(
        "movies",
        JSON.stringify(All)
    );
}

// Loads saved movies when page opens
function loadMovies() {

    let savedMovies =
        JSON.parse(
            localStorage.getItem("movies")
        );

    if (savedMovies) {

        All.length = 0;

        savedMovies.forEach(movie =>
            All.push(movie)
        );
    }
}

// Save after watched status changes
function saveWatchedStatus() {
    saveMovies();
}

// Save after ratings change
function saveRating() {
    saveMovies();
}

// Save after adding a new movie
function saveNewMovie() {
    saveMovies();
}


