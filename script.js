let All = [];
//Patrick's
function toggleMode()
{
    document.body.classList.toggle("darkmode");
}
document.getElementById("addButton").onclick = function()
{
    let title = document.getElementById("movielist").value;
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

    document.getElementById("movielist").value = "";
};
//Margaryta's
window.onload = async function(){
    await randomMovie(10);
}
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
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
    //Patrick's
    //Shows the saved star rating on this card
    restoreRating(movieTile, movie);
    });
}
//similar function to show() but only shows the name of movie and poster for the bucket reccomendation
function showBucket(movies){
    const movielist =document.getElementById("movierecommend");
    movielist.innerHTML = "";
    movies.forEach(movie => {
    const movieTile =document.createElement("div");
    movieTile.classList.add("movietile");
    movieTile.innerHTML = 
        `<div class="movie">
            <img src= "${movie.img}" alt="${movie.title}">
            <h3>${movie.title}</h3>
        </div>`;
    movielist.appendChild(movieTile);
    });
}
//Marks a movie as watched
function markwatched(title){
    const watch = All.find(movie => movie.title === title);
    watch.watched = !watch.watched;
    //Patrick's
    //save the new watched status to the account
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
    else if(filter.value === "Want to Watch"){
        return show(All.filter(movie => movie.watched === false));
    }
}

//changes if filter drop down changes by default all options are shown
document.getElementById("filter").addEventListener("change", filter);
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
        }
        //Patrick's: save the rating to the account
        saveRating(clickedStar, n);
    }
//Patrick's
//Saves each movie's watched status and star rating to the logged in account.
//There is no server, so everything is kept in the browser's localStorage.
//https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
//https://www.w3schools.com/js/js_json_stringify.asp
function currentUser(){
    let user = localStorage.getItem("currentUser");
    if (user == null || user == "") {
        user = "guest";
    }
    return user;
}


function saveMovies(){
    let keep = All.filter(movie => movie.added === true || movie.watched === true || movie.rating > 0);
    localStorage.setItem("movies_" + currentUser(), JSON.stringify(keep));
}

function loadMovies(){
    let saved = localStorage.getItem("movies_" + currentUser());
    if (saved == null) {
        return [];
    }
    return JSON.parse(saved);
}

function saveRating(clickedStar, n){
    let card = clickedStar.closest(".movie");
    let title = card.getElementsByTagName("h3")[0].innerText;
    let movie = All.find(movie => movie.title === title);
    if (movie && movie.rating !== n) {
        movie.rating = n;
        saveMovies();
    }
}

function restoreRating(movieTile, movie){
    if (movie.rating > 0) {
        let stars = movieTile.getElementsByClassName("star");
        rateMovie(stars[movie.rating - 1], movie.rating);
    }
}

