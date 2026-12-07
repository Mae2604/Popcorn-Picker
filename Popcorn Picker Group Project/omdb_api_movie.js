// Jose's API
// Uses the OMDb API to search for real movie data
//documentation
//https://wwww.omdbapi.com/
document.getElementById("addButton").onclick = async function()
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

        //Save movies after being added
        saveMovies();

        // Refresh movie list
        show(All);
    }
    else
    {
        alert("Movie not found.");
    }

    // Clear search box
    document.getElementById("movieTitle").value = "";
};