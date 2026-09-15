import './Homepopup.css';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://localhost:8000'
  : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu');

const Homepopup = () => {
  const navigate = useNavigate();
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [popupData, setPopupData] = useState(null);

  useEffect(() => {
    const fetchPopup = async () => {
      try {
        const response = await fetch(`${API_URL}/kec/popup`);
        if (response.ok) {
          const data = await response.json();
          // Pick the first active popup if available
          if (data && data.length > 0) {
            const activePopup = data[0];
            setPopupData(activePopup);
            setShowEventPopup(true);
          }
        }
      } catch (err) {
        console.error("Failed to fetch active home popup:", err);
      }
    };
    fetchPopup();
  }, []);

  if (!showEventPopup || !popupData) return null;

  const displayUrl = popupData.image_url
    ? (popupData.image_url.startsWith('/uploads') ? `${API_URL}${popupData.image_url}` : popupData.image_url)
    : null;

  const handleLinkClick = async (e) => {
    // Prevent default behaviour if it's a link to allow click tracking API call first
    e.preventDefault();

    // Call click tracking API asynchronously
    try {
      await fetch(`${API_URL}/kec/popup/${popupData.id}/click`, {
        method: 'POST'
      });
    } catch (err) {
      console.error("Failed to register click analytics:", err);
    }

    // Process click action
    if (popupData.pdf_url) {
      const fullPdfUrl = popupData.pdf_url.startsWith('/uploads') 
        ? `${API_URL}${popupData.pdf_url}` 
        : popupData.pdf_url;
      window.open(fullPdfUrl, '_blank', 'noopener,noreferrer');
    } else if (popupData.internal_link) {
      navigate(popupData.internal_link);
      setShowEventPopup(false);
    } else if (popupData.external_link) {
      window.open(popupData.external_link, '_blank', 'noopener,noreferrer');
    }
  };

  const isClickable = popupData.pdf_url || popupData.internal_link || popupData.external_link;

  return (
    <>
      {showEventPopup && (
        displayUrl ? (
          /* Central Image Modal */
          <div className="popup-overlay">
            <div className="event-popup-container">
              <div className="popup-content">
                <button
                  className="popup-close-btn"
                  onClick={() => setShowEventPopup(false)}
                >
                  ×
                </button>
                {isClickable ? (
                  <a href="#popup-action" onClick={handleLinkClick} style={{ cursor: 'pointer', display: 'block', width: '100%' }}>
                    <img
                      src={displayUrl}
                      alt={popupData.title || "College Announcement"}
                      className="event-popup-img"
                    />
                  </a>
                ) : (
                  <img
                    src={displayUrl}
                    alt={popupData.title || "College Announcement"}
                    className="event-popup-img"
                  />
                )}
                {popupData.pdf_url && (
                  <div className="popup-pdf-cta-container">
                    <button onClick={handleLinkClick} className="popup-pdf-cta-btn">
                      Click Here
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Bottom Text Banner */
          <div className="bottom-announcement-banner">
            <div className="bottom-announcement-container">
              <div className="bottom-announcement-content">
                <span style={{ marginRight: '8px' }}>📢</span>
                {isClickable ? (
                  <a 
                    href="#announcement" 
                    onClick={handleLinkClick} 
                    className="bottom-announcement-link"
                  >
                    {popupData.title}
                  </a>
                ) : (
                  <span>{popupData.title}</span>
                )}
                {popupData.description && (
                  <span style={{ color: '#cbd5e1', fontWeight: 'normal', marginLeft: '8px' }}>
                    — {popupData.description}
                  </span>
                )}
              </div>
              <button 
                className="bottom-announcement-close"
                onClick={() => setShowEventPopup(false)}
                title="Close announcement"
              >
                <span style={{ fontSize: '20px', fontWeight: 'bold' }}>×</span>
              </button>
            </div>
          </div>
        )
      )}
    </>
  );
};

export default Homepopup;
