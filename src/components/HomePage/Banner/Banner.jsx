import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "./Banner.css";
import { fetchJsonWithFallback, resolveBackendFileUrl } from "../../../config/api";
import SectionLoader from "../../Common/SectionLoader/SectionLoader";

export default function Banner() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchBanners = async () => {
      try {
        const { data, baseUrl } = await fetchJsonWithFallback('/kec/home-banners');
        if (!mounted) return;
        if (Array.isArray(data)) {
          const formatted = data.map(b => resolveBackendFileUrl(b.image, baseUrl));
          setImages(formatted);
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

  if (loading) {
    return (
      <div className="Banner-container">
        <SectionLoader label="Loading banners..." minHeight="320px" />
      </div>
    );
  }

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


