import React, { useState, useEffect } from 'react';
import './FlashNews.css';

const API_URL = process.env.REACT_APP_API_URL || '';

const FlashNews = () => {
  const [showAdmissionNews, setShowAdmissionNews] = useState(true);
  const [flashNews, setFlashNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(`${API_URL}/common/settings`);
        if (response.ok) {
          const data = await response.json();
          const activeNews = (data.flash_news || []).filter(item => item.active);
          setFlashNews(activeNews);
        }
      } catch (err) {
        console.error("Failed to fetch flash news:", err);
      }
    };
    fetchNews();
  }, []);

  if (!showAdmissionNews || flashNews.length === 0) {
    return null;
  }

  return (
    <>
      <div className="flash-news-popup">
        <button className="flash-news-close-btn" onClick={() => setShowAdmissionNews(false)}>
          ×
        </button>
        <div className="flash-news-content">
          {flashNews.map((item, idx) => (
            <React.Fragment key={item.id || idx}>
              <span>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    {item.text}
                  </a>
                ) : (
                  <span style={{ 
                    background: 'linear-gradient(90deg, #ffdd57, #ffffff, #ffdd57)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: 700,
                    fontSize: '1rem',
                    display: 'inline-block'
                  }}>
                    {item.text}
                  </span>
                )}
              </span>
              {idx < flashNews.length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
};

export default FlashNews;
