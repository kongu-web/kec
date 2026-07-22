import React, { useState, useEffect } from 'react';
import './Slider.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const importAll = (r) => r.keys().map(r);
const images = importAll(require.context('../../../assets/images/HomePage/Slider/', false, /\.(png|jpe?g|gif|svg)$/));

const Slider = () => {
  const [sliderImages, setSliderImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);

  // Fetch banners from database
  useEffect(() => {
    const fetchBanners = async () => {
      const api_url = process.env.REACT_APP_API_URL || '';
      try {
        const res = await fetch(`${api_url}/kec/home-banners`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            const formatted = data.map(b => 
              b.image.startsWith('http') ? b.image : `${api_url}${b.image}`
            );
            setSliderImages(formatted);
            return;
          }
        }
      } catch (err) {
        console.error("Failed to fetch dynamic banners, using local defaults:", err);
      }
      setSliderImages(images);
    };

    fetchBanners();
  }, []);

  const handleNext = () => {
    if (sliderImages.length === 0) return;
    setIsSliding(true);
    setTimeout(() => {
      setIsSliding(false);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 500);
  };

  const handlePrev = () => {
    if (sliderImages.length === 0) return;
    setIsSliding(true);
    setTimeout(() => {
      setIsSliding(false);
      setCurrentIndex((prevIndex) => (prevIndex - 1 + sliderImages.length) % sliderImages.length);
    }, 500);
  };

  // Automatically change slide every 5 seconds
  useEffect(() => {
    if (sliderImages.length === 0) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [sliderImages]);

  return (
    <div className="slider-container">
      <h1>Explore the Achievements of Our College and Students</h1>
      <div className={`slider ${isSliding ? 'sliding' : ''}`}>
        {sliderImages.length > 0 && (
          <img src={sliderImages[currentIndex]} alt={`Slide ${currentIndex}`} className="slider-image" />
        )}
      </div>
      <button className="slider-button prev" onClick={handlePrev}>
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="slider-button next" onClick={handleNext}>
        <i className="fas fa-chevron-right"></i>
      </button>
    </div>
  );
};

export default Slider;
