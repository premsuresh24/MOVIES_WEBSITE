// ===========================================
// MAX FILES 7
// MOVIE SEARCH APPLICATION
// ===========================================

const API_KEY = "20c8b4aa";

// ===========================
// TRENDING MOVIES
// ===========================

const movies = [
  {
    title: "Pushpa 2",
    rating: 8.7,
    genre: "Action",
    image: "images/pushpa-2.webp",
  },
  {
    title: "Kalki 2898 AD",
    rating: 8.5,
    genre: "Sci-Fi",
    image: "images/Kalki-2898.jpg",
  },
  {
    title: "Guntur Kaaram",
    rating: 8.4,
    genre: "Action",
    image: "images/gunturkaaram.jpg",
  },
  {
    title: "Devara",
    rating: 8.0,
    genre: "Drama",
    image: "images/devara.avif",
  },
  {
    title: "RRR",
    rating: 7.8,
    genre: "Action",
    image: "images/rrr2022.jpg",
  },
  {
    title: "Salaar",
    rating: 6.7,
    genre: "Action",
    image: "images/salaar.avif",
  },
  {
    title: "They Call Him OG",
    rating: 8.7,
    genre: "Action",
    image: "images/og.png",
  },
  {
    title: "Varanasi",
    rating: 9.4,
    genre: "sc-fi",
    image: "images/varanasi.png",
  },
];

// ===========================
// DOM ELEMENTS
// ===========================

const movieContainer = document.querySelector(".movieContainer");
const favoriteContainer = document.querySelector(".favoriteContainer");

const searchBtn = document.querySelector("#searchBtn");
const searchInput = document.querySelector("#searchInput");

const movieResult = document.querySelector("#movieResult");

const searchResults = document.querySelector("#searchResults");

const suggestions = document.querySelector("#suggestions");

// ===========================
// SEARCH MOVIES
// ===========================

async function searchMovies() {
  const movieName = searchInput.value.trim();

  suggestions.innerHTML = "";

  if (movieName === "") {
    alert("Please enter a movie name");

    return;
  }

  searchResults.innerHTML = `
  
      <div class="loading">

          <div class="spinner"></div>

          <h2>Searching Movies...</h2>

      </div>
  
  `;

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`,
    );

    const data = await response.json();

    searchResults.innerHTML = "";

    if (data.Response === "False") {
      searchResults.innerHTML = `
      
          <div class="errorCard">

              <h2>No Movies Found</h2>

          </div>
      
      `;

      return;
    }

    data.Search.forEach((movie) => {
      searchResults.innerHTML += `
      
      <div class="searchCard"

           onclick="searchMovie('${movie.Title.replace(/'/g, "\\'")}')">

            <img src="${movie.Poster}">

            <h3>${movie.Title}</h3>

            <p>${movie.Year}</p>

      </div>
      
      `;
    });
  } catch (error) {
    searchResults.innerHTML = `
    
        <div class="errorCard">

            <h2>🌐 Network Error</h2>

        </div>
    
    `;
  }
}

// ===========================
// MOVIE DETAILS
// ===========================

async function searchMovie(title) {
  const movieName = title || searchInput.value.trim();

  movieResult.innerHTML = `
        <div class="loading">

            <div class="spinner"></div>

            <h2>Loading Movie...</h2>

        </div>
    `;

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(movieName)}`,
    );

    const data = await response.json();

    if (data.Response === "False") {
      movieResult.innerHTML = `
                <div class="errorCard">

                    <h2>❌ Movie Not Found</h2>

                </div>
            `;

      return;
    }

    const movieQuery = data.Title.trim()
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");

    const telegramLink = `https://t.me/AutoFilter777bot?start=a_3J9DWNF_${movieQuery}`;

    movieResult.innerHTML = `
        
        <section class="movieDetails">

            <h2 class="movieDetailsText">
                🎬 Movie Details
            </h2>

            <div class="movieBanner"
                 style="background-image:url('${data.Poster}')">

                <div class="overlay">

                    <div class="movieCardDetails">

                        <img src="${data.Poster}" alt="${data.Title}">

                        <div class="movieInfo">

                            <h1>${data.Title}</h1>

                            <p>⭐ IMDb : ${data.imdbRating}</p>

                            <p>📅 Year : ${data.Year}</p>

                            <p>🎭 Genre : ${data.Genre}</p>

                            <p>⏱ Runtime : ${data.Runtime}</p>

                            <p>🎬 Director : ${data.Director}</p>

                            <p>🎭 Actors : ${data.Actors}</p>

                            <p class="plot">
                                ${data.Plot}
                            </p>

                            <button
                                class="favoriteBtn">

                                🩶 Add to Favorites

                            </button>

                            <a
                                class="getFiles7" href="${telegramLink}" target="_blank">

                                💜 Get Files on TG

                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </section>

        `;

    movieResult.scrollIntoView({
      behavior: "smooth",
    });

    // ===========================
    // FAVORITES
    // ===========================

    const favoriteBtn = document.querySelector(".favoriteBtn");

    favoriteBtn.addEventListener("click", () => {
      const favoriteMovie = {
        title: data.Title,

        poster: data.Poster,

        year: data.Year,

        rating: data.imdbRating,
      };

      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

      const alreadyExists = favorites.some((movie) => {
        return movie.title === favoriteMovie.title;
      });

      if (alreadyExists) {
        alert("⚠️ Movie already exists!");

        return;
      }

      favorites.push(favoriteMovie);

      localStorage.setItem("favorites", JSON.stringify(favorites));

      showFavorites();

      alert("❤️ Added to Favorites");
    });
  } catch (error) {
    movieResult.innerHTML = `
    
            <div class="errorCard">

                <h2>🌐 Network Error</h2>

                <p>Please check your internet connection.</p>

            </div>
        
        `;
  }
}

// ===========================
// SHOW FAVORITES
// ===========================

function showFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  favoriteContainer.innerHTML = "";

  if (favorites.length === 0) {
    favoriteContainer.innerHTML = `
            <h3 style="text-align:center;width:100%;">
                No Favorite Movies Yet ❤️
            </h3>
        `;

    return;
  }

  favorites.forEach((movie) => {
    favoriteContainer.innerHTML += `

        <div class="favoriteCard">

            <img src="${movie.poster}" alt="${movie.title}">

            <h3>${movie.title}</h3>

            <p>⭐ ${movie.rating}</p>

            <p>📅 ${movie.year}</p>

            <button
                class="removeBtn"
                onclick="removeFavorite('${movie.title.replace(/'/g, "\\'")}')">

                🗑 Remove

            </button>

        </div>

        `;
  });
}

// ===========================
// REMOVE FAVORITE
// ===========================

function removeFavorite(title) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  favorites = favorites.filter((movie) => {
    return movie.title !== title;
  });

  localStorage.setItem("favorites", JSON.stringify(favorites));

  showFavorites();
}

// ===========================
// TRENDING MOVIE CLICK
// ===========================

function searchTrendingMovie(title, clickedCard) {
  document.querySelectorAll(".movieCard").forEach((card) => {
    card.classList.remove("active");
  });

  clickedCard.classList.add("active");

  searchInput.value = title;

  searchMovie(title);
}

// ===========================
// LIVE SEARCH SUGGESTIONS
// ===========================

searchInput.addEventListener("input", async () => {
  const text = searchInput.value.trim();

  suggestions.innerHTML = "";

  if (text.length < 2) return;

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(text)}`,
    );

    const data = await response.json();

    if (data.Response === "True") {
      data.Search.forEach((movie) => {
        suggestions.innerHTML += `

                <div class="suggestionItem"
                     onclick="selectMovie('${movie.Title.replace(/'/g, "\\'")}')">

                    🎬 ${movie.Title}

                    <span>${movie.Year}</span>

                </div>

                `;
      });
    }
  } catch (error) {
    console.log(error);
  }
});

// ===========================
// SELECT MOVIE
// ===========================

function selectMovie(title) {
  searchInput.value = title;

  suggestions.innerHTML = "";

  searchMovie(title);
}

// ===========================
// EVENTS
// ===========================

searchBtn.addEventListener("click", searchMovies);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchMovies();
  }
});

// ===========================
// LOAD TRENDING MOVIES
// ===========================

movies.forEach((movie) => {
  movieContainer.innerHTML += `

    <div class="movieCard"
         onclick="searchTrendingMovie('${movie.title.replace(/'/g, "\\'")}', this)">

        <img src="${movie.image}" alt="${movie.title}">

        <h3>${movie.title}</h3>

        <p>

            <span>⭐ ${movie.rating}</span>

            | ${movie.genre}

        </p>

    </div>

    `;
});

// ===========================
// CLOSE SUGGESTIONS
// ===========================

document.addEventListener("click", (event) => {
  if (!event.target.closest(".searchBox")) {
    suggestions.innerHTML = "";
  }
});

// ===========================
// INITIALIZE
// ===========================

showFavorites();

// ===========================================
// MOBILE NAVBAR
// ===========================================

const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  const icon = menuToggle.querySelector("i");

  if (navMenu.classList.contains("active")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }
});

// ===========================================
// CLOSE MOBILE MENU AFTER CLICK
// ===========================================

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  });
});

// Make functions available to inline onclick

window.searchMovie = searchMovie;
window.selectMovie = selectMovie;
window.removeFavorite = removeFavorite;
window.searchTrendingMovie = searchTrendingMovie;
