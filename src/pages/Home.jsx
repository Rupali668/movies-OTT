import React, { useState, useEffect } from "react";

const Home = () => {
  const images = [
    "https://thestreamable.com/media/pages/news/netflix-launches-dark-season-3-explores-time-travel/007de5a711-1593180807/dark-season-3-1536x864-crop.jpg",
    "https://tse2.mm.bing.net/th/id/OIP.xKwd3G_tqeISleXYuvFVGgHaEK?r=0&w=1920&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://th.bing.com/th/id/OIP.N9JypMhyfdvaVoxSlGMJpQHaLH?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://th.bing.com/th/id/OIP.IQHoFLdWP8Wh2k6XOyMn3QHaFj?w=236&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
                setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextSlide = () => {
               setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
          setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="carousel">
      <button className="carousel-btn left" onClick={prevSlide}>
        &#10094;
      </button>

      <img
        className="carousel-image" src={images[index]} alt={`slide-${index + 1}`}draggable="false"      />

      <button className="carousel-btn right" onClick={nextSlide}>
      &#10095;
   </button>
    </div>
  );
};

export default Home;
