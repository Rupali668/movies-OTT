import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom"; 
import omdbApi from "../Service/omdbApi";
import "./Movies.css";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [message, setMessage] = useState("");

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get("query");

  useEffect(() => {
    const fetchMovies = async () => {
      const data = searchQuery
        ? await omdbApi.searchMovies(searchQuery)
        : await omdbApi.getTrendingMovies();
      setMovies(data || []);
    };
    fetchMovies();
  }, [searchQuery]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  const toggleFavorite = (movie) => {
    let updatedFavorites;
    if (favorites.find((m) => m.imdbID === movie.imdbID)) {
      updatedFavorites = favorites.filter((m) => m.imdbID !== movie.imdbID);
      setMessage(`${movie.Title} removed from favourites`);
    } else {
      updatedFavorites = [...favorites, movie];
      setMessage(`${movie.Title} added to favourites`);
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    setTimeout(() => setMessage(""), 2000);
  };

  const isLiked = (imdbID) => favorites.some((m) => m.imdbID === imdbID);

  return (
    <div className="movies-page">
      <h1 className="text-center my-4">
        {searchQuery ? `Search Results for "${searchQuery}"` : "Trending Movies"}
      </h1>

      {message && <div className="message-box">{message}</div>}

      <div className="movies-grid">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <div className="image-wrapper">
                <img src={movie.Poster} alt={movie.Title} />
                <span
                  className={`heart-icon ${isLiked(movie.imdbID) ? "liked" : ""}`}
                  onClick={() => toggleFavorite(movie)}
                >
                  ♥
                </span>
              </div>
              <h3 className="text-white">{movie.Title}</h3>

              {/* ✅ Watch Trailer button */}
              {movie.Trailer && (
                <a
                  href={movie.Trailer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="trailer-btn"
                >
                  🎬 Watch Trailer
                </a>
              )}
            </div>
          ))
        ) : (
          <p className="text-center">
            {searchQuery ? "No results found" : "No movies found"}
          </p>
        )}
      </div>
    </div>
  );
}

export default Movies;
