import React, { useState } from "react";
import "./GallerySection.css";

const GallerySection = () => {
  const [rotation, setRotation] = useState(0);

  const images = [
    "holi.png",
    "delhi.png",
    "goa.png",
    "eid.png",
    "diwali.png",
    "agra.png",
  ];

  const rotateNext = () => setRotation((prev) => prev - 60);
  const rotatePrev = () => setRotation((prev) => prev + 60);

  return (
    <div className="carousel-wrapper">
      <div className="carousel-container">
        <div
          className="carousel-spinner"
          style={{ transform: `rotateY(${rotation}deg)` }}
        >
          {images.map((src, index) => (
            <div
              key={index}
              className="carousel-item"
              style={{
                transform: `rotateY(${index * 60}deg) translateZ(400px)`,
              }}
            >
              <img src={src} alt={`Slide ${index}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="controls">
        <button onClick={rotatePrev}>Prev</button>
        <button onClick={rotateNext}>Next</button>
      </div>
    </div>
  );
};

export default GallerySection;
