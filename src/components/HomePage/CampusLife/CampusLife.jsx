import React, { useState, useEffect } from "react";
import "./CampusLife.css";
import { Link } from "react-router-dom";

import sports from "../../../assets/images/HomePage/sports.webp";
import itpark from "../../../assets/images/itpark.webp";
import clubs from "../../../assets/images/HomePage/clubs.webp";
import cultural from "../../../assets/images/HomePage/cultural.webp";
import music from "../../../assets/images/HomePage/music.webp";
import healthcare from "../../../assets/images/HomePage/healthcare.webp";
import gym from "../../../assets/images/HomePage/gym.webp";
import learning from "../../../assets/images/HomePage/learning.webp";
import hostel from "../../../assets/images/HomePage/hostel.webp";
import transport from "../../../assets/images/bus.webp";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const defaultItems = [
  {
    title: "Sports & Athletics",
    desc: "State-level facilities",
    img: sports,
    path: "/facilities/physicaldept",
  },
  {
    title: "Cultural Events",
    desc: "Annual tech fest & symposiums",
    img: cultural,
    path: "https://enthusia.kongu.edu/",
  },
  {
    title: "Learning Spaces",
    desc: "24/7 library access",
    img: learning,
    path: "/facilities/library",
  },
  {
    title: "Student Clubs",
    desc: "50+ active clubs",
    img: clubs,
    path: "/student-centric-activities",
  },
  {
    title: "World-Class Hostel Facilities",
    desc: "Separate hostels for boys & girls with modern amenities, Wi-Fi, and 24/7 security",
    img: hostel,
    path: "/facilities/hostelsandaccomodation",
  },
  {
    title: "Transport Facilities",
    desc: "Extensive bus network for easy commute",
    img: transport,
    path: "/facilities/transport",
  },
  {
    title: "Music & Arts",
    desc: "Creative expression",
    img: music,
    path: "https://enthusia.kongu.edu/",
  },
  {
    title: "Fitness Center",
    desc: "Modern gym facilities",
    img: gym,
    path: "/facilities/physicaldept",
  },
  {
    title: "IT & Innovation Hub",
    desc: "State-of-the-art tech ecosystem",
    img: itpark,
    path: "/coe",
  },
  {
    title: "Health Care",
    desc: "24/7 medical support",
    img: healthcare,
    path: "/facilities/dispensary",
  },
];

const fallbackImages = [sports, cultural, learning, clubs, hostel, transport, music, gym, itpark, healthcare];

const getFallbackImage = (title, index) => {
  const t = (title || "").toLowerCase();
  if (t.includes("sport")) return sports;
  if (t.includes("cultural")) return cultural;
  if (t.includes("learn") || t.includes("librar")) return learning;
  if (t.includes("club")) return clubs;
  if (t.includes("hostel")) return hostel;
  if (t.includes("transport") || t.includes("bus")) return transport;
  if (t.includes("music") || t.includes("art")) return music;
  if (t.includes("fit") || t.includes("gym")) return gym;
  if (t.includes("it") || t.includes("innov")) return itpark;
  if (t.includes("health") || t.includes("medic")) return healthcare;
  return fallbackImages[index % fallbackImages.length];
};

const resolveImageUrl = (imgSrc, title, index) => {
  if (!imgSrc) return getFallbackImage(title, index);
  if (typeof imgSrc !== 'string') return imgSrc;
  if (imgSrc.includes('/static/media/')) {
    return getFallbackImage(title, index);
  }
  if (imgSrc.startsWith("http://") || imgSrc.startsWith("https://") || imgSrc.startsWith("data:") || imgSrc.startsWith("blob:")) {
    return imgSrc;
  }
  const cleanPath = imgSrc.startsWith('/') ? imgSrc : `/${imgSrc}`;
  return `${API_URL}${cleanPath}`;
};

// Dynamic Row Pattern:
// Row 1 (indices 0, 1, 2, 3): 4 small cards (span 1 each)
// Row 2 (indices 4, 5)      : 2 cards -> 1st card LARGE (span 3), 2nd card normal (span 1)
// Row 3 (indices 6, 7, 8, 9): 4 small cards (span 1 each)
// Row 4 (indices 10, 11)    : 2 cards -> 1st card LARGE (span 3), 2nd card normal (span 1)
// Row 5 (indices 12, 13, 14, 15): 4 small cards (span 1 each)
const getCardSize = (index) => {
  const pos = index % 6;
  return pos === 4 ? "wide" : "small";
};

const getGridStyle = (index) => {
  const pos = index % 6;

  if (pos === 4) {
    return { gridColumn: "1 / span 3", width: "100%", textDecoration: "none" };
  }
  if (pos === 5) {
    return { gridColumn: "4 / span 1", width: "100%", textDecoration: "none" };
  }
  return { gridColumn: "span 1", width: "100%", textDecoration: "none" };
};

export default function CampusLife() {
  const [moments, setMoments] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/kec/campus-moments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMoments(data);
        }
      })
      .catch((err) => console.error("Error fetching campus moments:", err));
  }, []);

  const displayItems = moments.length > 0
    ? moments.map((m, idx) => ({
        title: m.title,
        desc: m.description,
        img: resolveImageUrl(m.image, m.title, idx),
        path: m.page_link || "/",
      }))
    : defaultItems.map((item, idx) => ({
        ...item,
        img: resolveImageUrl(item.img, item.title, idx),
      }));

  return (
    <section className="campus-life">
      <span className="pill">Campus Life - Fun, Thrive & Learn @ KEC</span>
      <h2>Where energy ignites excellence and every moment fuels your future</h2>
      <p className="subtitle">
        Kongu Engineering College is a vibrant academic community where rigorous scholarship, innovation, and holistic development come together to shape future-ready professionals
      </p>

      <div className="gallery">
        {displayItems.map((item, i) => {
          const isExternal = item.path.startsWith("http://") || item.path.startsWith("https://");
          const cardSize = getCardSize(i);
          const gridStyle = getGridStyle(i);
          const fallbackSrc = getFallbackImage(item.title, i);

          const cardContent = (
            <>
              <img
                src={item.img}
                alt={item.title}
                className="card-image"
                onError={(e) => {
                  if (e.target.src !== fallbackSrc) {
                    e.target.src = fallbackSrc;
                  }
                }}
              />
              <div className="overlay_home">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </>
          );

          return isExternal ? (
            <a
              href={item.path}
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              className={`card ${cardSize}`}
              style={gridStyle}
            >
              {cardContent}
            </a>
          ) : (
            <Link
              to={item.path}
              key={i}
              className={`card ${cardSize}`}
              style={gridStyle}
            >
              {cardContent}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
