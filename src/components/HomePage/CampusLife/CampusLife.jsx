import React, { useState, useEffect } from "react";
import "./CampusLife.css";
import { Link } from "react-router-dom";
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from "../../../config/api";
import SectionLoader from "../../Common/SectionLoader/SectionLoader";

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

const LOCAL_DEFAULT_ASSETS = {
  "sports.webp": sports,
  "cultural.webp": cultural,
  "learning.webp": learning,
  "clubs.webp": clubs,
  "hostel.webp": hostel,
  "transport.webp": transport,
  "music.webp": music,
  "gym.webp": gym,
  "itpark.webp": itpark,
  "healthcare.webp": healthcare,
};

const getBundledAssetByTitle = (title) => {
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
  return sports;
};

const resolveImageUrl = (imgSrc, title, baseUrl) => {
  if (!imgSrc || typeof imgSrc !== 'string') return getBundledAssetByTitle(title);
  if (imgSrc.startsWith("data:") || imgSrc.startsWith("blob:")) {
    return imgSrc;
  }
  // Map DB placeholder /uploads/defaults/<file> directly to bundled local assets
  const defaultMatch = imgSrc.match(/\/uploads\/defaults\/([^/?#]+)$/i);
  if (defaultMatch && LOCAL_DEFAULT_ASSETS[defaultMatch[1].toLowerCase()]) {
    return LOCAL_DEFAULT_ASSETS[defaultMatch[1].toLowerCase()];
  }
  return resolveBackendFileUrl(imgSrc, baseUrl);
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
  const [apiBase, setApiBase] = useState(API_URL);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchJsonWithFallback('/kec/campus-moments')
      .then(({ data, baseUrl }) => {
        if (!mounted) return;
        if (baseUrl) setApiBase(baseUrl);
        if (Array.isArray(data)) {
          setMoments(data);
        }
      })
      .catch((err) => console.error("Error fetching campus moments:", err))
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const displayItems = moments.map((m) => ({
    title: m.title,
    desc: m.description,
    img: resolveImageUrl(m.image, m.title, apiBase),
    path: m.page_link || "/",
  }));

  return (
    <section className="campus-life">
      <span className="pill">Campus Life - Fun, Thrive & Learn @ KEC</span>
      <h2>Where energy ignites excellence and every moment fuels your future</h2>
      <p className="subtitle">
        Kongu Engineering College is a vibrant academic community where rigorous scholarship, innovation, and holistic development come together to shape future-ready professionals
      </p>

      {loading ? (
        <SectionLoader label="Loading campus moments..." minHeight="280px" />
      ) : (
        <div className="gallery">
          {displayItems.map((item, i) => {
          const isExternal = item.path.startsWith("http://") || item.path.startsWith("https://");
          const cardSize = getCardSize(i);
          const gridStyle = getGridStyle(i);
          const fallbackSrc = getBundledAssetByTitle(item.title);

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
      )}
    </section>
  );
}
