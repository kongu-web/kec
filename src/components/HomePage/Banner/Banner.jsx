import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "./Banner.css";

import img1 from "../../../assets/images/1.webp";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const defaultImages = [img1];

export default function Banner() {
  const [images, setImages] = useState(defaultImages);

  useEffect(() => {
    const fetchBanners = async () => {
      const api_url = API_URL;
      try {
        const res = await fetch(`${api_url}/kec/home-banners`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            const formatted = data.map(b => 
              b.image.startsWith('http') ? b.image : `${api_url}${b.image}`
            );
            setImages(formatted);
          }
        }
      } catch (err) {
        console.error("Failed to fetch dynamic banners, using local defaults:", err);
      }
    };

    fetchBanners();
  }, []);

  return (
    <div className="Banner-container">
      <Swiper
        key={images.length}
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        navigation
        loop={images.length > 1}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              className="banner-image"
              alt={`Kongu Engineering College Campus - Slide ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
              fetchpriority={index === 0 ? "high" : "auto"}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}


