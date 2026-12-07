
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const images = [
    "/images/image1.jpg",
    "/images/image2.jpg",
    "/images/image3.jpg",
    "/images/image4.jpg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Next Image
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  // Previous Image
  const prevImage = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + images.length) % images.length
    );
  };

  // Automatic Image Rotation
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container">
      <h1>Image Carousel</h1>

      <div className="carousel">
        <button className="arrow" onClick={prevImage}>
          &#10094;
        </button>

        <img
          src={images[currentIndex]}
          alt="Carousel Image"
        />

        <button className="arrow" onClick={nextImage}>
          &#10095;
        </button>
      </div>

      <div className="buttons">
        <button onClick={prevImage}>Previous</button>
        <button onClick={nextImage}>Next</button>
      </div>

      <p className="counter">
        Image {currentIndex + 1} of {images.length}
      </p>

      <footer>
        Name: Rohith V | Register Number: YOUR REGISTER NUMBER
      </footer>
    </div>
  );
}

export default App;
