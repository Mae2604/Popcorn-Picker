let movies = [
    {
        title: "Jaws",
        watched: false,
        rating: 0,
        image: "images/jaws.jpg"
    },
    {
        title: "Toy Story 3",
        watched: false,
        rating: 0,
        image: "images/toystory.jpg"
    },
    {
        title: "The Godfather",
        watched: false,
        rating: 0,
        image: "images/godfather.jpg"
    },
    {
        title: "Back to the Future",
        watched: false,
        rating: 0,
        image: "images/backtothefuture.jpg"
    },
    {
        title: "The Shawshank Redemption",
        watched: false,
        rating: 0,
        image: "images/shawshank.jpg"
    }
];

function toggleMode() {
    document.body.classList.toggle("darkmode");
}

function saveMovies() {
    localStorage.setItem("movies", JSON.stringify(movies));
}

function loadMovies() {

    let savedMovies =
        JSON.parse(localStorage.getItem("movies"));

    if (savedMovies) {
        movies = savedMovies;
    }

}

function addMovie() {

    let title =
        document.getElementById("movieTitle").value.trim();

    if (title === "") {
        alert("Please enter a movie title.");
        return;
    }

    movies.push({
        title: title,
        watched: false,
        rating: 0,
        image: "images/tape.png"
    });

    saveMovies();
    displayMovies();

    document.getElementById("movieTitle").value = "";
}

function markWatched(index) {

    movies[index].watched =
        !movies[index].watched;

    saveMovies();
    displayMovies();
}

function rateMovie(index, rating) {

    movies[index].rating = rating;

    saveMovies();
    displayMovies();
}

function displayMovies() {

    const filterValue =
        document.getElementById("filter").value;

    const container =
        document.querySelector(".movietile");

    container.innerHTML = "";

    movies.forEach((movie, index) => {

        if (
            filterValue === "Watched" &&
            !movie.watched
        ) {
            return;
        }

        if (
            filterValue === "Want to Watch" &&
            movie.watched
        ) {
            return;
        }

        container.innerHTML += `
        <div class="movie">

            <img src="${movie.image}"
                 alt="${movie.title}">

            <h3>${movie.title}</h3>

            <p>
                ${movie.watched
                    ? "Watched"
                    : "Want to Watch"}
            </p>

            <p>
                Rating: ${movie.rating} ⭐
            </p>

            <button onclick="markWatched(${index})">
                ${movie.watched
                    ? "Unwatch"
                    : "Watched"}
            </button>

            <br><br>

            <button onclick="rateMovie(${index},1)">1⭐</button>
            <button onclick="rateMovie(${index},2)">2⭐</button>
            <button onclick="rateMovie(${index},3)">3⭐</button>
            <button onclick="rateMovie(${index},4)">4⭐</button>
            <button onclick="rateMovie(${index},5)">5⭐</button>

        </div>
        `;
    });
}

document.getElementById("addButton")
    .addEventListener("click", addMovie);

document.getElementById("filter")
    .addEventListener("change", displayMovies);

document.getElementById("movieTitle")
    .addEventListener("keypress", function (event) {

        if (event.key === "Enter") {
            addMovie();
        }

    });

loadMovies();
displayMovies();
