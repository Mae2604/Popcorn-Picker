//Margaryta's bucket list
let bucket = [];
// Jose's API
// Uses the OMDb API to search for real movie data
//documentation
//https://www.omdbapi.com/
//document.getElementById("addButton").onclick = async function()
//Patrick's: only if page has the button
if (document.getElementById("addButton")) document.getElementById("addButton").onclick = async function()
{
    // Get movie title from search bar
    let title = document.getElementById("movieTitle").value;

    // Stop if search box is empty
    if (title == "") return;
    // Send request to OMDb API
    const response =
        await fetch(
            `https://www.omdbapi.com/?apikey=874092f4&t=${title}`
        );

    // Convert response into JSON 
    const data = await response.json();

    // Add movie if it exists
    if (data.Response === "True")
    {
            All.push({
                title: data.Title,
                img: data.Poster,
                watched: false
            });
            //Patrick's: mark as added so it saves
            All[All.length - 1].added = true;

            //Save movies after being added
            saveMovies();

            // Refresh movie list
            show(All);
            
            document.getElementById("movieTitle").value="";
    }
    else
    {
        alert("Movie not found.");
    }

    // Clear search box
    document.getElementById("movieTitle").value = "";
}

//Margaryta's
//https://www.w3schools.com/js/js_asynchronous.asp
//https://rpubs.com/adbhatta/1295048
//Random movies found and generated on front page using omdb api
//selects a word from the list, the words are selected to be one of most popular
//https://www.guinnessworldrecords.com/world-records/764414-most-commonly-used-movie-title
//https://www.reddit.com/r/dataisbeautiful/comments/8fmrlq/most_common_words_used_in_movie_titlesoc/

function randomCommomWord(){
    const word = ["action","horror","hero","magic","broken","new","mystery","mother","night","day","rain","two","the","behind","lost","star","world","in"];
    return word[Math.floor(Math.random() *word.length)];
}
//function that looks for 5 random movies off the random word chosen by random common word function 
async function randomMovie(length, type){
    const fiveMovies = Array.from({length: length}, async () =>{
        try{
            //each time api fetches a new movie/series information based off the new ramdomdly selected word from the randomCommonWord function
            const res = await fetch(`https://www.omdbapi.com/?s=${randomCommomWord()}&type=${type}&apikey=874092f4`);
            const info = await res.json();
            //if there is a response found
            if(info.Response === "True"){
                //selects only 1 random movie from the search and selects it storing in sel
                const num = Math.floor(Math.random() * info.Search.length);
                const sel = info.Search[num];
                return{
                    //returns only title, image and makes it by default as not watched
                    title: sel.Title,
                    img: sel.Poster,
                    watched: false
                }
                
            }
        }
        //catches errors
        catch(error){
            console.log("Error", error);
        }
    });
    //https://www.w3schools.com/js/js_async_promises.asp
    //fivegen waits for all movies to be generated 
    const fivegen = await Promise.all(fiveMovies);
    //movies get pushed to the front page
    All.push(...fivegen.filter(movie => movie != null));
    saveMovies();
    show(All);
}
async function randomMovieBucket(length){
    const fiveMovies = Array.from({length: length}, async () =>{
        try{
            //each time api fetches a new movie information based off the new ramdomdly selected word from the randomCommonWord function
            const res = await fetch(`https://www.omdbapi.com/?s=${randomCommomWord()}&type=movie&apikey=874092f4`);
            const info = await res.json();
            //if there is a response found
            if(info.Response === "True"){
                //selects only 1 random movie from the search and selects it storing in sel
                const num = Math.floor(Math.random() * info.Search.length);
                const sel = info.Search[num];
                return{
                    //returns only title, image and makes it by default as not watched
                    title: sel.Title,
                    img: sel.Poster,
                }
                
            }
        }
        //catches errors
        catch(error){
            console.log("Error", error);
        }
    });
    const fivegen = await Promise.all(fiveMovies);
    bucket.push(...fivegen.filter(movie => movie != null));
    saveMovies();
    showBucket(bucket);
}
//Margaryta's
//The bucket that upon being clicked, shakes and generates one random movie recommendation
async function ranBucket(){
    const bucket = document.querySelector(".bucket");
    bucket.classList.remove("shake");
    void bucket.offsetWidth;
    bucket.classList.add("shake");
    await randomMovieBucket(1);
}