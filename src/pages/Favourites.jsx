import React, { useEffect, useState } from "react";

function Favourites() {
  const [favorites, setFavorites] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(favs);
  }, []);

  const removeFavorite = (imdbID) => {
    const updatedFavorites = favorites.filter((movie) => movie.imdbID !== imdbID);
    setFavorites(updatedFavorites);
        localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
     setMessage("Removed from favorites!");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="movies-page" style={{ position: "relative" }}>
      {message && (
        <div
          style={{
        position: "fixed",
            top: "20px",
            right: "20px",
            background: "#ff4d4d",
         color: "white",
            padding: "10px 20px",
                        borderRadius: "8px",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
        zIndex: 1000,
          }}
      >
          {message}
        </div>      )}

      <h1 style={{ textAlign: "center", margin: "20px 0" }}>My Favourites</h1>
      <div className="movies-grid">
        {favorites.length > 0 ? (
      favorites.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
          <img src={movie.Poster} alt={movie.Title} />
              <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
                          <span
         style={{ cursor: "pointer", fontSize: "24px", color: "red" }}
                onClick={() => removeFavorite(movie.imdbID)}          >
        ❤️
              </span>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center" }}>No favorites yet.</p>
        )}
      </div>
    </div>
  );
}

export default Favourites;
