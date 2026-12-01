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
    }