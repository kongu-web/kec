import React, { useState, useEffect } from 'react';
import './Slider.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const importAll = (r) => r.keys().map(r);
let images = [];
try {
  images = importAll(require.context('../../../../assets/images/Achievements/Students', false, /\.(png|jpe?g|jpg|JPG|webp|svg)$/i));
} catch (e) {
  console.log("No student achievement images found in local folder", e);
}

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);

  const handleNext = () => {
    if (images.length <= 1) return;
    setIsSliding(true);
    setTimeout(() => {
      setIsSliding(false);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 400);
  };

  const handlePrev = () => {
    if (images.length <= 1) return;
    setIsSliding(true);
    setTimeout(() => {
      setIsSliding(false);
      setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    }, 400);
  };

  // Automatically change slide every 5 seconds
  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, images.length]);

  if (!images || images.length === 0) return null;

  return (
    <div className="slider-container">
      <div className={`slider ${isSliding ? 'sliding' : ''}`}>
        <img
          src={images[currentIndex]}
          alt={`Student Achievement Slide ${currentIndex + 1}`}
          className="slider-image"
        />
      </div>
      {images.length > 1 && (
        <>
          <button className="slider-button prev" onClick={handlePrev} aria-label="Previous Slide">
            <FaChevronLeft />
          </button>
          <button className="slider-button next" onClick={handleNext} aria-label="Next Slide">
            <FaChevronRight />
          </button>
        </>
      )}
    </div>
  );
};

export default Slider;

