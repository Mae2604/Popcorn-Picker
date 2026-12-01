function toggleMode()
{
    document.body.classList.toggle("darkmode");
}

document.getElementById("addButton").onclick = function()
{
    let title = document.getElementById("movieTitle").value;
    if (title == "") return;

    document.getElementsByClassName("movietile")[0].innerHTML +=
        "<div class='movie'><h3>" + title + "</h3><p>Want to Watch</p><button>Watched</button></div>";

    document.getElementById("movieTitle").value = "";
};