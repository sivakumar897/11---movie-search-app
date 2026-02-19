const apiKey = "cb2f7ba2";

async function searchMovie() {

    const movieName = document.getElementById("movieInput").value.trim();
    const result = document.getElementById("result");

    if (movieName === "") {
        alert("Please enter a movie name!");
        return;
    }

    result.innerHTML = "Loading...";

    try {

        const response = await fetch(
            `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`
        );

        const data = await response.json();

        // If movie not found
        if (data.Response === "False") {
            result.innerHTML = `
                <p style="color:red;">❌ ${data.Error}</p>
            `;
            return;
        }

        result.innerHTML = `
            <div class="movie-card">
                <img src="${data.Poster !== "N/A" ? data.Poster : "https://via.placeholder.com/150"}">
                <h2>${data.Title}</h2>
                <p><strong>Year:</strong> ${data.Year}</p>
                <p><strong>Genre:</strong> ${data.Genre}</p>
                <p><strong>Director:</strong> ${data.Director}</p>
                <p><strong>IMDB Rating:</strong> ⭐ ${data.imdbRating}</p>
                <p><strong>Plot:</strong> ${data.Plot}</p>
            </div>
        `;

    } catch (error) {

        result.innerHTML = `
            <p style="color:red;">⚠ Something went wrong. Check your API key or internet.</p>
        `;
    }
}
