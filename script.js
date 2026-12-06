const TMDB_API_KEY = "e8a789824e977e43bbea83a08700aaae"

// SEARCH ELEMENTS
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

// TVMAZE SEARCH
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") return;

    fetch("https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(searchTerm))
        .then(response => response.json())
        .then(data => {
            const resultsGrid = document.getElementById("results-grid");
            const resultsSection = document.getElementById("results");

            resultsGrid.innerHTML = "";
            resultsSection.style.display = "block";

            if (data.length === 0) {
                resultsGrid.innerHTML = "<p>No shows found. Try another search.</p>";
            }

            data.forEach(item => {
                const show = item.show;
                const showCard = document.createElement("div");

                showCard.classList.add("show-card");

                showCard.innerHTML = `
                    <div class="show-poster">
                        ${
                            show.image && show.image.original
                            ? `<img src="${show.image.original}" alt="${show.name}"
                                 onerror="this.style.display='none'">`
                            : `<div class="no-poster">NO POSTER AVAILABLE</div>`
                        }
                    </div>

                    <div class="show-info">
                        <h3>${show.name}</h3>
                        <p>${show.genres.join(" . ") || "Genre unavailable"}</p>
                        <span class="rating">
                            ★ ${show.rating.average || "N/A"}
                        </span>
                    </div>
                `;

                resultsGrid.appendChild(showCard);
            });

            resultsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        })
        .catch(error => console.log("Error:", error));
});


// TMDB FEATURED MOVIES
const featuredMovies = document.querySelectorAll(
    "#shows .show-card[data-movie]"
);

featuredMovies.forEach(card => {
    const movieName = card.dataset.movie;

    fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(movieName)}`
    )
        .then(response => {
            if (!response.ok) {
                throw new Error("TMDB request failed");
            }

            return response.json();
        })
        .then(data => {
            const movie = data.results.find(result =>
                result.title.toLowerCase() === movieName.toLowerCase()
            ) || data.results[0];

            if (!movie) {
                console.log("Movie not found:", movieName);
                return;
            }

            // DISPLAY POSTER
            const poster = card.querySelector(".movie-poster");

            poster.innerHTML = movie.poster_path
                ? `<img src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                       alt="${movie.title} poster">`
                : "NO POSTER AVAILABLE";

            // DISPLAY RATING
            const rating = card.querySelector("[data-rating]");

            rating.textContent = movie.vote_average
                ? "★ " + movie.vote_average.toFixed(1) + "/10"
                : "Not rated";

            // DISPLAY RELEASE YEAR
            const year = card.querySelector("[data-year]");

            year.textContent = movie.release_date
                ? movie.release_date.substring(0, 4)
                : "Year unavailable";
        })
        .catch(error => console.log("TMDB error:", error));
});
