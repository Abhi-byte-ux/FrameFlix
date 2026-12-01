
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        return;
    }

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
    .catch(error => {
        console.log("Error:", error);
    });
});
