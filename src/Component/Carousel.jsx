
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Carousel.css";

const Carousel = () => {
  const navigate = useNavigate();

  const images = [
    {
      url: "https://wallpaperbat.com/img/867983-dark-netflix-series-wallpaper.jpg",
      title: "Dark - Season 3",
      description: "In a small German town, the disappearance of children reveals a time-travel mystery spanning generations.",
      trailerUrl: "https://www.youtube.com/embed/cq2iTHoLrt0"
    },
    {
      url: "https://wallpaperaccess.com/full/241279.jpg",
      title: "Death Note",
      description: "A student discovers a notebook that grants the power to kill anyone.A battle of intellect between Light and L.",
      trailerUrl: "https://www.youtube.com/embed/NlJZ-YgAt-c"
    },
    {
      url: "https://wallpapercave.com/wp/wp10855538.jpg",
      title: "Demon Slayer",
      description: "Tanjiro’s journey against demons.",
      trailerUrl: "https://www.youtube.com/embed/VQGCKyvzIM4"
    },
    {
      url: "https://wallpapercave.com/wp/wp6794247.jpg",
      title: "Breaking Bad",
      description: "A high school chemistry teacher turns to making meth.",
      trailerUrl: "https://www.youtube.com/embed/HhesaQXLuRY"
    },
    {
      url: "https://images.wallpapersden.com/image/download/the-100_bGVtbGqUmZqaraWkpJRoZWVlrWZrbW0.jpg",
      title: "The 100",
      description: "A hundred juvenile prisoners are sent to Earth to see if it’s habitable after a nuclear apocalypse.",
      trailerUrl: "https://www.youtube.com/embed/aDrsItJ_HU4"
    }
  ];

  const [index, setIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) {
      const interval = setInterval(() => {
        setIndex(prev => (prev + 1) % images.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [images.length, isModalOpen]);

  const nextSlide = () => setIndex(prev => (prev + 1) % images.length);
  const prevSlide = () => setIndex(prev => (prev - 1 + images.length) % images.length);

  return (
    <div className="carousel">
      <button className="carousel-btn left" onClick={prevSlide}>&#10094;</button>

      <div className="carousel-slide">
        <img
          className="carousel-image"src={images[index].url} alt={`slide-${index + 1}`}
          draggable="false"
        />
        <div className="carousel-text">
          <h2>{images[index].title}</h2>
          <p>{images[index].description}</p>
  <button className="carousel-btn-watch" onClick={() => setIsModalOpen(true)}>
            Watch Now
</button>
      </div>
  </div>

      <button className="carousel-btn right" onClick={nextSlide}>&#10095;</button>

      {isModalOpen && (
        <div className="modal-overlay">
    <div className="modal-content">
     <button className="close-btn" onClick={() => setIsModalOpen(false)}>
        <p className="back">X</p>
      </button>
            <iframe
              width="100%"
              height="500"
              src={images[index].trailerUrl}
              title="Trailer"
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
        ></iframe>
          </div>
        </div>
      )}

  <button className="bottom-login-btn" onClick={() => navigate("/login")}>
        Login / Signup
    </button>
    </div>
  );
};

export default Carousel;
