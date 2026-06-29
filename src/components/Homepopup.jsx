import './Homepopup.css';
import React, { useState, useEffect } from 'react';

const API_URL = process.env.REACT_APP_API_URL || '';

const Homepopup = () => {
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [popupData, setPopupData] = useState(null);

  useEffect(() => {
    const fetchPopup = async () => {
      try {
        const response = await fetch(`${API_URL}/common/settings`);
        if (response.ok) {
          const data = await response.json();
          if (data.home_popup && data.home_popup.active && data.home_popup.image_url) {
            setPopupData(data.home_popup);
            
            const hasShownPopup = sessionStorage.getItem('popupShown');
            if (!hasShownPopup) {
              setShowEventPopup(true);
              sessionStorage.setItem('popupShown', 'true');
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch home popup:", err);
      }
    };
    fetchPopup();
  }, []);

  if (!showEventPopup || !popupData || !popupData.image_url) return null;

  const displayUrl = popupData.image_url.startsWith('/uploads') 
    ? `${API_URL}${popupData.image_url}` 
    : popupData.image_url;

  return (
    <>
      {showEventPopup && (
        <div className="popup-overlay">
          <div className="event-popup-container">
            <div className="popup-content">
              <button
                className="popup-close-btn"
                onClick={() => setShowEventPopup(false)}
              >
                ×
              </button>
              {popupData.link ? (
                <a href={popupData.link} target="_blank" rel="noopener noreferrer">
                  <img
                    src={displayUrl}
                    alt="College Announcement"
                    className="event-popup-img"
                  />
                </a>
              ) : (
                <img
                  src={displayUrl}
                  alt="College Announcement"
                  className="event-popup-img"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Homepopup;
