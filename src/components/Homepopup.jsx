import './Homepopup.css';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://localhost:8000'
  : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu');

const Homepopup = () => {
  const navigate = useNavigate();
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [popups, setPopups] = useState([]);

  useEffect(() => {
    const fetchPopup = async () => {
      try {
        const response = await fetch(`${API_URL}/kec/popup`);
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setPopups(data);
            setShowEventPopup(true);
          }
        }
      } catch (err) {
        console.error("Failed to fetch active home popup:", err);
      }
    };
    fetchPopup();
  }, []);

  if (!showEventPopup || popups.length === 0) return null;

  const resolveMediaUrl = (url) => {
    if (!url) return null;
    return url.startsWith('/uploads') ? `${API_URL}${url}` : url;
  };

  const handleLinkClick = async (e, item) => {
    e.preventDefault();

    try {
      await fetch(`${API_URL}/kec/popup/${item.id}/click`, {
        method: 'POST'
      });
    } catch (err) {
      console.error("Failed to register click analytics:", err);
    }

    if (item.pdf_url) {
      window.open(resolveMediaUrl(item.pdf_url), '_blank', 'noopener,noreferrer');
    } else if (item.internal_link) {
      navigate(item.internal_link);
      setShowEventPopup(false);
    } else if (item.external_link) {
      window.open(item.external_link, '_blank', 'noopener,noreferrer');
    } else if (item.image_url) {
      window.open(resolveMediaUrl(item.image_url), '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bottom-announcement-banner" role="region" aria-label="Announcements">
      <button
        className="bottom-announcement-close"
        onClick={() => setShowEventPopup(false)}
        title="Close announcements"
        aria-label="Close announcements"
      >
        <span>×</span>
      </button>
      <div className="bottom-announcement-list">
        {popups.map((item) => {
          const isClickable = Boolean(
            item.pdf_url || item.internal_link || item.external_link || item.image_url
          );

          return (
            <div key={item.id} className="bottom-announcement-item">
              <span className="bottom-announcement-icon" aria-hidden="true">📢</span>
              {isClickable ? (
                <a
                  href="#announcement"
                  onClick={(e) => handleLinkClick(e, item)}
                  className="bottom-announcement-link"
                >
                  {item.title}
                </a>
              ) : (
                <span className="bottom-announcement-text">{item.title}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Homepopup;
