import React, { useState, useEffect } from "react";
import "./Updates.css";
import Footer from "../../HomePage/Footer/Footer";
import Section from "../../HomePage/Section/Section";
import Navbar from "../../HomePage/navbar/Navbar";
import Spinner from "../../Spinner";

import { staticUpdates } from "./staticUpdates";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const Updates = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allUpdates, setAllUpdates] = useState(() => {
    const sorted = [...staticUpdates];
    sorted.sort((a, b) => b.date - a.date);
    return sorted;
  });

  useEffect(() => {
    const api_url = process.env.REACT_APP_API_URL || '';

    const formatDate = (dateObj) => {
      const d = dateObj.getDate();
      const m = dateObj.getMonth() + 1;
      const y = dateObj.getFullYear();
      return `${d}.${m}.${y}`;
    };

    fetch(`${api_url}/kec/updates`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch updates");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          const dbFormatted = data.map(item => {
            const dateObj = new Date(item.date);
            const dateStr = formatDate(dateObj);
            
            // Format to match filename caption: append ' on D.M.YYYY' if not present
            let displayName = item.description;
            if (!displayName.toLowerCase().includes("on " + dateStr) && !displayName.toLowerCase().includes("on " + dateObj.toLocaleDateString())) {
              displayName = `${displayName} on ${dateStr}`;
            }

            return {
              src: item.image_path.startsWith('http') ? item.image_path : `${api_url}${item.image_path}`,
              name: displayName,
              date: dateObj
            };
          });

          const combined = [...dbFormatted, ...staticUpdates];
          combined.sort((a, b) => b.date - a.date);
          setAllUpdates(combined);
        }
      })
      .catch(err => {
        console.warn("Failed to load updates from DB, displaying static only:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const splitLines = (name) => {
    if (!name) return { line1: "", line2: "" };
    const words = name.split(" ");
    const mid = Math.ceil(words.length / 2);
    return {
      line1: words.slice(0, mid).join(" "),
      line2: words.slice(mid).join(" "),
    };
  };

  const handleCardClick = (img) => setSelectedImage(img);
  const handleCloseModal = () => setSelectedImage(null);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (selectedImage) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalTouchAction = document.body.style.touchAction;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') handleCloseModal();
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalBodyOverflow || '';
        document.documentElement.style.overflow = originalHtmlOverflow || '';
        document.body.style.touchAction = originalTouchAction || '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedImage]);

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="updates-container">
        <h2 className="updates-title">Recent Updates</h2>
        <div className="updates-grid">
          {allUpdates.map((img, idx) => {
            const { line1, line2 } = splitLines(img.name);
            return (
              <div
                className="updates-card"
                key={idx}
                onClick={() => handleCardClick(img)}
              >
                <img src={img.src} alt={img.name} className="updates-img" />
                <p className="updates-caption">
                  {line1}
                  <br />
                  {line2}
                </p>
              </div>
            );
          })}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div className="updates-modal" onClick={handleCloseModal}>
            <div className="updates-modal-content">
              <img
                src={selectedImage.src}
                alt={selectedImage.name}
                className="updates-modal-image"
              />
              <div className="updates-modal-text">{selectedImage.name}</div>
              <button
                className="updates-modal-close"
                onClick={handleCloseModal}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Updates;
