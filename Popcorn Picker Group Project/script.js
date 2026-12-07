//Patrick's
function toggleMode()
{
    document.body.classList.toggle("darkmode");
}
document.getElementById("addButton").onclick = function()
{
    let title = document.getElementById("movieTitle").value;
    if (title == "") return;

//Jose's
//Add movie to the existing movie array
All.push({
    title: title,
    img: "images/tape.png",
    watched: false
});

//Jose's
//Save movies after adding one
saveMovies();

//Refresh movie list
show(All);

    document.getElementById("movieTitle").value = "";
};
//Margaryta's
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
const All = [{title: "Jaws" , img: "images/jaws.jpg", watched: false},
    {title: "Toy Story 3" ,img: "images/toystory.jpg", watched: false},
    {title: "The Godfather" ,img: "images/godfather.jpg", watched: false},
    {title: "Back to the Future" ,img: "images/backtothefuture.jpg", watched: false},
    {title: "The Shawshank Redemption" ,img: "images/shawshank.jpg", watched: false}
];

//Jose's
//Save movie data to local storage
function saveMovies()
{
    localStorage.setItem(
        "movies",
        JSON.stringify(All)
    );
}

//Jose's
//load saved movie data when page opens
function loadMovies()
{
    const savedMovies = 
        JSON.parse(
            localStorage.getItem("movies")
        );

    if (savedMovies)
    {
        All.length = 0;

        savedMovies.forEach(movie =>
            All.push(movie)
        );
    }
}

//determines if movie is watched or not
function watched(n){
    if(n === true){
        return All.filter(movie => movie.watched === true);
    }
    else{
        return All.filter(movie => movie.watched === false);
    }
}
//displays card layout
//https://www.w3schools.com/jsref/prop_html_innerhtml.asp
//https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild
function show(movies){
    const movielist =document.getElementById("movielist");
    movielist.innerHTML = "";
    movies.forEach(movie => {
    const movieTile =document.createElement("div");
    movieTile.classList.add("movietile");
    movieTile.innerHTML = 
        `<div class="movie">
            <img src= "${movie.img}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${movie.watched ? "Watched": "Want to watch"}</p>
            <div class="card-rating">
                    <span onclick="rateMovie(this, 1)" class="star">&#9733;</span>
                    <span onclick="rateMovie(this, 2)" class="star">&#9733;</span>
                    <span onclick="rateMovie(this, 3)" class="star">&#9733;</span>
                    <span onclick="rateMovie(this, 4)" class="star">&#9733;</span>
                    <span onclick="rateMovie(this, 5)" class="star">&#9733;</span>
                    <p class="output">Rating is: 0/5</p>
                </div>
            <button onclick= "markwatched('${movie.title}')">
                ${movie.watched ? "Watched" :"Want to watch"}
            </button>
        </div>`;
    movielist.appendChild(movieTile);

    });
}
//Marks a movie as watched
function markwatched(title){
    const watch = All.find(movie => movie.title === title);
    watch.watched = !watch.watched;

//Jose's
//Save watched status after changing it
    saveMovies();
    
    filter();
}
//filter for all, watched and wish to watch shortly as wish
function filter(){
    const filter = document.getElementById("filter");
    if(filter.value === "All"){
        return show(All);
    }
    else if(filter.value === "Watched"){
        return show(All.filter(movie => movie.watched === true));
    }
    else if(filter.value === "Wish"){
        return show(All.filter(movie => movie.watched === false));
    }
}
//changes if filter drop down changes by default all options are shown
document.getElementById("filter").addEventListener("change", filter);

//Jose's
//Load saved movies before displaying them
loadMovies();
show(All);

//Emily's
function rateMovie(clickedStar, n) {
        let cardRating = clickedStar.parentElement;
        let stars = cardRating.getElementsByClassName("star");
        let output = cardRating.getElementsByClassName("output")[0];

        let cls = "";
        if (n == 1) cls = "one";
        else if (n == 2) cls = "two";
        else if (n == 3) cls = "three";
        else if (n == 4) cls = "four";
        else if (n == 5) cls = "five";

        for (let i = 0; i < stars.length; i++) {
            if (i < n) {
                stars[i].className = "star " + cls;
            } else {
                stars[i].className = "star";
            }
        }

        if (output) {
            output.innerText = "Rating is: " + n + "/5";

            //Jose's
            //Save movie data after updates
            saveMovies();
        }
    }