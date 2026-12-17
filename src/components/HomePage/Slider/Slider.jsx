import React, { useState, useEffect } from 'react';
import './Slider.css';
import { fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';

const Slider = () => {
  const [sliderImages, setSliderImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch banners from database
  useEffect(() => {
    let mounted = true;
    const fetchBanners = async () => {
      try {
        const { data, baseUrl } = await fetchJsonWithFallback('/kec/home-banners');
        if (!mounted) return;
        if (Array.isArray(data)) {
          const formatted = data.map(b => resolveBackendFileUrl(b.image, baseUrl));
          setSliderImages(formatted);
        }
      } catch (err) {
        console.error("Failed to fetch dynamic banners:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchBanners();
    return () => {
      mounted = false;
    };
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
        {loading ? (
          <SectionLoader label="Loading highlights..." minHeight="260px" />
        ) : sliderImages.length > 0 && (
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
