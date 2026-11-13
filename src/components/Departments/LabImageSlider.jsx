import React, { useState, useEffect, useRef } from 'react';
import './LabImageSlider.css';
import { getFormattedImageUrl } from '../../utils/imageHelper';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const resolveLabImg = (imgSrc, fallback) => {
  if (!imgSrc) return fallback;
  let clean = String(imgSrc).trim();
  if (clean.startsWith('http://localhost:8000') || clean.startsWith('http://127.0.0.1:8000')) {
    clean = clean.replace(/^http:\/\/(localhost|127\.0\.0\.1):8000/, '');
  }
  if (clean.startsWith('http://') || clean.startsWith('https://') || clean.startsWith('blob:')) {
    return clean;
  }
  if (clean.startsWith('/uploads/') || clean.startsWith('uploads/')) {
    const rel = clean.startsWith('/') ? clean : `/${clean}`;
    return `${API_URL}${rel}`;
  }
  return getFormattedImageUrl(clean, fallback);
};

const LabImageSlider = ({ lab, fallbackImage }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);

  // Extract all valid images from lab (supporting both 'images' array and single 'image')
  const images = React.useMemo(() => {
    if (!lab) return [];
    let list = [];

    if (Array.isArray(lab.images) && lab.images.length > 0) {
      list = lab.images.filter(img => img && typeof img === 'string' && img.trim() !== '');
    } else if (typeof lab.images === 'string' && lab.images.trim()) {
      try {
        const parsed = JSON.parse(lab.images);
        if (Array.isArray(parsed)) list = parsed.filter(Boolean);
      } catch {
        list = lab.images.split(',').map(s => s.trim()).filter(Boolean);
      }
    }

    // Fallback to single 'image' field if 'images' array is empty
    if (list.length === 0 && lab.image && typeof lab.image === 'string' && lab.image.trim() !== '') {
      list = [lab.image.trim()];
    }

    return list;
  }, [lab]);

  // Reset index when lab changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [lab?.topic, lab?.name]);

  // Autoplay slideshow when 2 or more images
  useEffect(() => {
    if (images.length <= 1 || isHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [images.length, isHovered]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex(prev => (prev + 1) % images.length);
  };

  // 1. If no images at all, display fallback image or nothing
  if (images.length === 0) {
    if (!fallbackImage) return null;
    return (
      <div className="single-lab-image-wrap">
        <img
          src={fallbackImage}
          alt={lab?.topic || lab?.name || 'Laboratory'}
          className="single-lab-image"
        />
      </div>
    );
  }

  // 2. If exactly one image, display clean single image view
  if (images.length === 1) {
    const singleSrc = resolveLabImg(images[0], fallbackImage);
    return (
      <div className="single-lab-image-wrap">
        <img
          src={singleSrc}
          alt={lab?.topic || lab?.name || 'Laboratory'}
          className="single-lab-image"
          onError={(e) => {
            e.target.onerror = null;
            if (fallbackImage) e.target.src = fallbackImage;
          }}
        />
      </div>
    );
  }

  // 3. Multiple images -> Render interactive slideshow (no top-right badge, no thumbnails, no dots)
  const activeSrc = resolveLabImg(images[currentIndex], fallbackImage);

  return (
    <div
      className="lab-slider-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="lab-slider-main">
        <img
          key={currentIndex}
          src={activeSrc}
          alt={`${lab?.topic || lab?.name || 'Laboratory'} - View ${currentIndex + 1}`}
          className="lab-slider-img"
          onError={(e) => {
            e.target.onerror = null;
            if (fallbackImage) e.target.src = fallbackImage;
          }}
        />

        {/* Previous Button */}
        <button
          type="button"
          onClick={handlePrev}
          className="lab-slider-btn prev"
          title="Previous Image"
          aria-label="Previous Image"
        >
          <FaChevronLeft size={18} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={handleNext}
          className="lab-slider-btn next"
          title="Next Image"
          aria-label="Next Image"
        >
          <FaChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default LabImageSlider;
