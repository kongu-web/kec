import React, { useState, useRef, useEffect } from "react";
import "./FelicitationSection.css";
import { fetchJsonWithFallback, normalizeApiUrl } from "../../../config/api";
import SectionLoader from "../../Common/SectionLoader/SectionLoader";

import video1 from "../../../assets/images/HomePage/video1thum.webp";
import video2 from "../../../assets/images/HomePage/video2thum.webp";
import video3 from "../../../assets/images/HomePage/video3thum.webp";
import video4 from "../../../assets/images/HomePage/video4thum.webp";
import video5 from "../../../assets/images/HomePage/video5thum.webp";
import video6 from "../../../assets/images/HomePage/video6thum.webp";
import video7 from "../../../assets/images/HomePage/video7thum.webp";
import video8 from "../../../assets/images/HomePage/video8thum.webp";
import video9 from "../../../assets/images/HomePage/video9thum.webp";
import video10 from "../../../assets/images/HomePage/video10thum.webp";
import video11 from "../../../assets/images/HomePage/video11thum.webp";
import video12 from "../../../assets/images/HomePage/video12thum.webp";
import video13 from "../../../assets/images/HomePage/video13thum.webp";

const cleanId = (id) => {
  if (!id) return '';
  return id.split('?')[0].split('&')[0];
};

const getYouTubeId = (url) => {
  if (!url) return '';
  const regExp = /^(https?:\/\/)?(www\.|m\.)?(youtube\.com|youtu\.be)\/(watch\?v=|embed\/|shorts\/)?([a-zA-Z0-9_-]{11})([\?&].*)?$/;
  const match = url.match(regExp);
  return (match && match[5]) ? match[5] : '';
};

const defaultVideos = [
 {
    id: "pvui6WqwwiY?si",
    title: "38th Graduation Day",
    desc: "38th Graduation Day",
    thumb: video13,
  },
   {
    id: "dQCXtJCeh7Q",
    title: "Techno Cultural Fest",
    desc: "Glimpse of the Techno Cultural Fest ",
    thumb: video12,
  },
   {
    id: "efHL1O6bFPI",
    title: "SIH",
    desc: "Cognitivex: GenAI Hackathon",
    thumb: video11,
  },
   {
    id: "-bfVWAnaC4U",
    title: "Sports Event",
    desc: "Kongu Trophy Day 3",
    thumb: video10,
  },
   {
    id: "-5a4A1TKyds",
    title: "Sports Event",
    desc: "Kongu Trophy Day 2",
    thumb: video9,
  },
  {
    id: "AziujvFBzmk",
    title: "Banana Fiber",
    desc: "Transforming banana fiber waste into drinking straws and Kraft paper creates eco-friendly alternatives ",
    thumb: video8,
  },
  {
    id: "FxDbwNgap4k",
    title: "ENTHUSIA",
    desc: "DAY 2 GLIMPSE",
    thumb: video7,
  },
  {
    id: "B7NsaTDIJ_8",
    title: "ENTHUSIA",
    desc: "DAY 1 GLIMPSE",
    thumb: video6,
  },
  {
    id: "mOQsJJ7bc5E",
    title: "Grand Guest Lecture on Role of Youth in Nation Building",
    desc: "Thiru.K.Annamalai IPS, Chief Servant",
    thumb: video4,
  },
  {
    id: "zCHAk4zMi5E?si",
    title: "Shaping your life beyond the Class rooms",
    desc: "Dr.Jayanthasri Balakrishnan at KEC",
    thumb: video5,
  },
  {
    id: "xFd5g7vmZeQ",
    title: "New Logo Launch",
    desc: "Cheers to New Heights and New Horizons",
    thumb: video1,
  },
  {
    id: "aHDwHF3gerg",
    title: "Centre of Excellence",
    desc: "Robotics and Automation Tour",
    thumb: video2,
  },
  {
    id: "4u7DNT-wEZ8",
    title: "Entrepreneurship Journey - Idhayam Global Brand",
    desc: "Thiru.V.R.Muthu CEO, Idhayam Family",
    thumb: video3,
  },
];

function FelicitationSection() {
  const [showVideo, setShowVideo] = useState(false);
  const [playVideo, setPlayVideo] = useState(false);
  const scrollRef = useRef(null);
  const lastEndedTimeRef = useRef(0);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeIndexRef = useRef(activeIndex);
  const videosRef = useRef(videos);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    videosRef.current = videos;
  }, [videos]);

  // Load YouTube IFrame API script
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      } else {
        document.head.appendChild(tag);
      }
    }
  }, []);

  const handleVideoEnd = () => {
    const now = Date.now();
    if (now - lastEndedTimeRef.current < 1500) return;
    lastEndedTimeRef.current = now;

    if (!videosRef.current || videosRef.current.length === 0) return;
    const nextIndex = (activeIndexRef.current + 1) % videosRef.current.length;
    setActiveIndex(nextIndex);
    setShowVideo(true);
    setPlayVideo(true);

    if (scrollRef.current && scrollRef.current.children[nextIndex]) {
      scrollRef.current.children[nextIndex].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start'
      });
    }
  };

  useEffect(() => {
    let mounted = true;
    const fetchCelebrations = async () => {
      try {
        const { data, baseUrl } = await fetchJsonWithFallback('/kec/home-celebrations?page=1&limit=50');
        if (!mounted) return;
        if (data && data.items && data.items.length > 0) {
          const formatted = data.items.map(item => {
            const ytId = getYouTubeId(item.youtube_link);
            const thumbUrl = item.cover_image.startsWith('http')
              ? normalizeApiUrl(item.cover_image, baseUrl)
              : `${baseUrl}${item.cover_image}`;
            return {
              id: ytId,
              title: item.event_name || 'Celebration Highlight',
              desc: item.event_name || 'Celebration Highlight',
              thumb: thumbUrl
            };
          });
          setVideos(formatted);
          return;
        }
        setVideos([]);
      } catch (err) {
        console.error("Failed to fetch home celebrations:", err);
        if (mounted) setVideos([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchCelebrations();
    return () => {
      mounted = false;
    };
  }, []);

  const activeVideo = videos[activeIndex] || videos[0] || { id: "", title: "", desc: "", thumb: "" };

  // Listen to YouTube Iframe postMessage events safely without mutating React's DOM tree
  useEffect(() => {
    if (!playVideo) return;

    const handlePostMessage = (event) => {
      try {
        let data = event.data;
        if (typeof data === 'string') {
          if (!data.includes('infoDelivery') && !data.includes('onStateChange')) return;
          data = JSON.parse(data);
        }
        if (data) {
          if (
            (data.event === 'onStateChange' && data.info === 0) ||
            (data.event === 'infoDelivery' && data.info && data.info.playerState === 0)
          ) {
            handleVideoEnd();
          }
        }
      } catch (e) {
        // ignore non-JSON messages
      }
    };

    window.addEventListener('message', handlePostMessage);

    return () => {
      window.removeEventListener('message', handlePostMessage);
    };
  }, [playVideo]);

  if (loading) {
    return (
      <section className="felicitation-section fallback-section">
        <span className="section-pill">Felicitation Ceremony @ KEC</span>

        <h2>Celebrating Excellence &amp; Achievement</h2>
        <p className="section-subtitle">
          Witness our proud moments as we honor outstanding performers,
          innovators, and achievers
        </p>

        <SectionLoader label="Loading celebration highlights..." minHeight="220px" />
      </section>
    );
  }

  if (videos.length === 0) {
    return (
      <section className="felicitation-section fallback-section">
        <span className="section-pill">Felicitation Ceremony @ KEC</span>

        <h2>Celebrating Excellence & Achievement</h2>
        <p className="section-subtitle">
          Witness our proud moments as we honor outstanding performers,
          innovators, and achievers
        </p>

        <div className="celebration-fallback-container">
          <div className="celebration-fallback-card">
            <h3 className="celebration-fallback-slogan typed-text-celebration">Transform Yourself</h3>
            <p className="celebration-fallback-message">New celebrations and event highlights are coming soon. Stay tuned!</p>
          </div>
        </div>
      </section>
    );
  }

  const handleThumbnailClick = (index) => {
    setActiveIndex(index);
    setShowVideo(true);
    setPlayVideo(false);

    if (scrollRef.current && scrollRef.current.children[index]) {
      scrollRef.current.children[index].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start'
      });
    }
  };

  return (
    <section className="felicitation-section">
      <span className="section-pill">Felicitation Ceremony @ KEC</span>

      <h2>Celebrating Excellence & Achievement</h2>
      <p className="section-subtitle">
        Witness our proud moments as we honor outstanding performers,
        innovators, and achievers
      </p>

      {/* Main Video */}
      <div className="video-card">
        {!showVideo ? (
          <div className="video-poster" onClick={() => { setShowVideo(true); setPlayVideo(true); }}>
            <img src={activeVideo.thumb} alt={activeVideo.title} loading="eager" decoding="async" />
            <button className="play-btn">▶</button>

            <div className="video-overlay">
              <h3>{activeVideo.title}</h3>
              <p>{activeVideo.desc}</p>
            </div>
          </div>
        ) : (
          <div className="video-frame">
            {!playVideo ? (
              <div className="video-poster" onClick={() => setPlayVideo(true)}>
                <img src={activeVideo.thumb} alt={activeVideo.title} loading="eager" decoding="async" />

                <div className="video-overlay">
                  <h3>{activeVideo.title}</h3>
                  <p>{activeVideo.desc}</p>
                </div>

                <button className="play-btn">▶</button>
              </div>
            ) : (
              <iframe
                id="felicitation-yt-player"
                src={`https://www.youtube.com/embed/${cleanId(activeVideo.id)}?autoplay=1&rel=0&enablejsapi=1`}
                title={activeVideo.title}
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            )}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {/* Thumbnails Carousel */}
      <div className="carousel-container">
        <button
          className="carousel-btn left-btn"
          onClick={() => {
            const scrollAmount = window.innerWidth <= 480 ? 300 : (window.innerWidth <= 768 ? 278 : 325);
            scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
          }}
        >
          ‹
        </button>

        <div className="video-thumbnails" ref={scrollRef}>
          {videos.map((item, i) => (
            <div
              key={i}
              className={`thumb-card ${activeIndex === i ? "active-thumb" : ""}`}
              onClick={() => handleThumbnailClick(i)}
            >
              <img 
                src={item.thumb} 
                alt={item.title} 
                loading={i < 4 ? "eager" : "lazy"} 
                decoding="async" 
              />

              <div className="thumb-overlay">
                <button className="thumb-play">▶</button>
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-btn right-btn"
          onClick={() => {
            const scrollAmount = window.innerWidth <= 480 ? 300 : (window.innerWidth <= 768 ? 278 : 325);
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          }}
        >
          ›
        </button>
      </div>
    </section>
  );
}

export default FelicitationSection;
