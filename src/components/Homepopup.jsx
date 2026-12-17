import './Homepopup.css';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../config/api';

const Homepopup = () => {
  const navigate = useNavigate();
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [popups, setPopups] = useState([]);
  const [apiBase, setApiBase] = useState(API_URL);

  useEffect(() => {
    let mounted = true;
    const fetchPopup = async () => {
      try {
        const { data, baseUrl } = await fetchJsonWithFallback('/kec/popup');
        if (!mounted) return;
        if (baseUrl) setApiBase(baseUrl);
        if (Array.isArray(data) && data.length > 0) {
          setPopups(data);
          setShowEventPopup(true);
        }
      } catch (err) {
        console.error("Failed to fetch active home popup:", err);
      }
    };
    fetchPopup();
    return () => {
      mounted = false;
    };
  }, []);

  if (!showEventPopup || popups.length === 0) return null;

  const resolveMediaUrl = (url) => {
    if (!url) return null;
    return resolveBackendFileUrl(url, apiBase);
  };

  const handleLinkClick = async (e, item) => {
    e.preventDefault();

    try {
      await fetch(`${apiBase}/kec/popup/${item.id}/click`, {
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
