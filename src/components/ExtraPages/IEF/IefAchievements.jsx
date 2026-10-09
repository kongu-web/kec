import React, { useState, useEffect } from 'react';
import './IEF.css';
import Navbar2 from './navbar';
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import API_URL from '../../../config/api';

const getMediaUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_URL}${cleanPath}`;
};

const IefAchievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/kec/ief/achievements?_t=${Date.now()}`, { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch achievements");
        return res.json();
      })
      .then(data => {
        setAchievements(Array.isArray(data) ? data : []);
      })
      .catch(err => console.error("Error loading IEF achievements:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <Navbar2 />
      
      <div className="ief-page ief-subpage-wrapper" style={{ backgroundColor: '#f8fafc' }}>
        {/* Dynamic Background Glows */}
        <div className="tech-glow glow-1"></div>
        <div className="tech-glow glow-2"></div>

        {/* Hero Section */}
        <div className="container" style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 20px' }}>
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-2" style={{ color: '#003d5b', fontSize: '2.2rem' }}>
              Achievements &amp; Recognitions
            </h1>
            <p className="text-muted mx-auto" style={{ maxWidth: '680px', fontSize: '0.95rem' }}>
              Key awards, recognitions, hackathon triumphs, and milestone achievements of Kongu Engineering College Innovation &amp; Entrepreneurship Forum (IEF @ KEC).
            </p>
            <div style={{ height: '3px', width: '80px', backgroundColor: '#009edb', margin: '14px auto 0 auto', borderRadius: '2px' }}></div>
          </div>

          {/* Achievements Content */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading achievements...</span>
              </div>
              <p className="mt-3 text-muted">Loading achievements...</p>
            </div>
          ) : achievements.length === 0 ? (
            <div className="text-center py-5 my-5 border rounded-4 bg-white shadow-sm" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <i className="fas fa-award fa-3x text-secondary mb-3" style={{ color: '#f59e0b' }}></i>
              <h4 className="fw-bold text-dark">No Achievements Listed</h4>
              <p className="text-muted mb-0">No achievement records uploaded yet. Please check back later.</p>
            </div>
          ) : (
            <div className="ief-achievements-grid">
              {achievements
                .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0) || (b.id - a.id))
                .map((item) => {
                  const imageUrl = item.image_path ? getMediaUrl(item.image_path) : null;
                  const pdfUrl = item.pdf_path ? getMediaUrl(item.pdf_path) : null;

                  return (
                    <div 
                      key={item.id} 
                      className="bg-white rounded-3 shadow-sm d-flex flex-column h-100"
                      style={{
                        border: '1px solid #e2e8f0',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 12px 24px -4px rgba(0, 61, 91, 0.12)';
                        e.currentTarget.style.borderColor = '#93c5fd';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
                        e.currentTarget.style.borderColor = '#e2e8f0';
                      }}
                    >
                      {/* Fixed Size Image Container - 100% full image visible */}
                      <div 
                        style={{
                          width: '100%',
                          height: '210px',
                          backgroundColor: '#f8fafc',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                          position: 'relative',
                          borderBottom: '1px solid #e2e8f0',
                          padding: '6px'
                        }}
                      >
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt={item.title}
                            onClick={() => setSelectedImage(imageUrl)}
                            style={{
                              maxWidth: '100%',
                              maxHeight: '100%',
                              width: 'auto',
                              height: 'auto',
                              objectFit: 'contain',
                              cursor: 'pointer',
                              borderRadius: '8px',
                              transition: 'transform 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            title="Click to view full image"
                          />
                        ) : (
                          <div className="text-center text-muted" style={{ padding: '20px' }}>
                            <i className="fas fa-award fa-3x mb-2" style={{ color: '#cbd5e1' }}></i>
                            <p className="mb-0" style={{ fontSize: '11px', fontWeight: '600' }}>KEC IEF Achievement</p>
                          </div>
                        )}
                      </div>

                      {/* Content Area */}
                      <div className="p-3 d-flex flex-column flex-grow-1" style={{ gap: '8px' }}>
                        <h3 
                          className="fw-bold mb-1" 
                          style={{ 
                            fontSize: '1rem', 
                            color: '#003d5b',
                            lineHeight: '1.4',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}
                          title={item.title}
                        >
                          {item.title}
                        </h3>

                        {item.description && (
                          <p 
                            className="text-secondary mb-2" 
                            style={{ 
                              fontSize: '0.85rem', 
                              lineHeight: '1.5',
                              color: '#64748b',
                              display: '-webkit-box',
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              flexGrow: 1
                            }}
                            title={item.description}
                          >
                            {item.description}
                          </p>
                        )}

                        {/* View PDF Document Button */}
                        {pdfUrl && (
                          <div className="mt-auto pt-2">
                            <a
                              href={pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '7px 14px',
                                backgroundColor: '#eff6ff',
                                color: '#1d4ed8',
                                borderRadius: '8px',
                                fontSize: '12px',
                                fontWeight: '700',
                                textDecoration: 'none',
                                border: '1px solid #bfdbfe',
                                transition: 'all 0.2s ease',
                                width: '100%',
                                justifyContent: 'center'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#1d4ed8';
                                e.currentTarget.style.color = '#ffffff';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#eff6ff';
                                e.currentTarget.style.color = '#1d4ed8';
                              }}
                            >
                              <i className="far fa-file-pdf"></i> View PDF
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Preview Modal for Full Image View */}
      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            cursor: 'zoom-out'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '90vh',
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '8px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <button
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'absolute',
                top: '-16px',
                right: '-16px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: '#ef4444',
                color: '#fff',
                border: 'none',
                fontWeight: 'bold',
                fontSize: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.2)'
              }}
            >
              &times;
            </button>
            <img 
              src={selectedImage} 
              alt="Achievement Full Preview" 
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: '12px'
              }} 
            />
          </div>
        </div>
      )}
      
      <Footer />
    </>
  );
};

export default IefAchievements;
