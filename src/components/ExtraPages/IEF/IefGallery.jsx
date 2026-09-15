import React, { useState, useEffect } from 'react';
import './IEF.css';
import Navbar2 from './navbar';
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));
const API = process.env.REACT_APP_API_URL || API_URL;

const getDocumentUrl = (path) => {
  if (!path) return '#';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${API}${cleanPath}`;
};

const IefGallery = () => {
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch(`${API}/kec/ief/gallery`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch gallery");
        return res.json();
      })
      .then(data => {
        setGalleryImages(Array.isArray(data) ? data : []);
      })
      .catch(err => console.error("Error loading IEF gallery:", err))
      .finally(() => setLoading(false));
  }, []);

  // Lock background scroll when lightbox modal is open
  useEffect(() => {
    if (showModal) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalBodyTouchAction = document.body.style.touchAction;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') closeModal();
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalBodyOverflow || '';
        document.documentElement.style.overflow = originalHtmlOverflow || '';
        document.body.style.touchAction = originalBodyTouchAction || '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.touchAction = '';
    }
  }, [showModal]);

  const openLightbox = (img) => {
    setSelectedImage(img);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  return (
    <>
      <Navbar />
      <Navbar2 />
      
      <div className="ief-page" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
        {/* Dynamic Background Glows */}
        <div className="tech-glow glow-1"></div>
        <div className="tech-glow glow-2"></div>

        {/* Gallery Hero Section */}
        <div className="container ief-gallery-container">
          <div className="text-center mb-4">
            <h1 className="hero-title ief-gallery-hero-title">
              IEF <span style={{ color: '#009edb' }}>EVENTS AND ACHIEVERS GALLERY</span>
            </h1>
            <p className="hero-subtitle ief-gallery-hero-subtitle">
              Glimpses of innovation hackathons, entrepreneurship development programs, prototype expos, and startup incubation milestones at Kongu Engineering College.
            </p>
            <div style={{ height: '3px', width: '80px', backgroundColor: '#009edb', margin: '15px auto 0 auto', borderRadius: '2px' }}></div>
          </div>

          {/* Gallery Content */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading gallery...</span>
              </div>
              <p className="mt-3 text-muted">Loading IEF gallery images...</p>
            </div>
          ) : galleryImages.length === 0 ? (
            <div className="text-center py-5 my-5 border rounded-4 bg-light shadow-sm" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <i className="fas fa-images fa-3x text-secondary mb-3"></i>
              <h4 className="fw-bold text-dark">Not Uploaded Yet</h4>
              <p className="text-muted mb-0">No gallery images uploaded yet.</p>
            </div>
          ) : (
            <div className="ief-gallery-grid-container">
              {[...galleryImages]
                .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0) || (b.id - a.id))
                .map((item) => (
                <div key={item.id}>
                  <div 
                    className="card h-100 border-0 shadow-sm overflow-hidden" 
                    style={{ 
                      borderRadius: '12px', 
                      cursor: 'pointer', 
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      backgroundColor: '#fff'
                    }}
                    onClick={() => openLightbox(item)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                    }}
                  >
                    <div className="position-relative overflow-hidden ief-gallery-image-wrapper">
                      <img 
                        src={getDocumentUrl(item.image_path)} 
                        alt={item.title || "IEF Gallery Photo"} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <div 
                        className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                        style={{ 
                          backgroundColor: 'rgba(48, 56, 119, 0.4)', 
                          opacity: 0, 
                          transition: 'opacity 0.3s ease' 
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                      >
                        <i className="fas fa-search-plus text-white fa-2x"></i>
                      </div>
                    </div>
                    {item.title && (
                      <div className="card-body p-2 text-center">
                        <h6 className="card-title mb-0 fw-semibold text-truncate" title={item.title} style={{ color: '#303877', fontSize: '0.8rem' }}>
                          {item.title}
                        </h6>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image Lightbox Modal */}
      {showModal && selectedImage && (
        <div 
          className="modal-overlay" 
          onClick={closeModal}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.88)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overscrollBehavior: 'contain'
          }}
        >
          {/* Prominent Circular Close Button */}
          <button 
            type="button" 
            onClick={closeModal}
            aria-label="Close Modal"
            style={{
              position: 'fixed',
              top: '25px',
              right: '25px',
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              color: '#ffffff',
              border: '2px solid rgba(255, 255, 255, 0.6)',
              borderRadius: '50%',
              width: '46px',
              height: '46px',
              fontSize: '22px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 100000,
              boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
              backdropFilter: 'blur(6px)',
              transition: 'all 0.2s ease-in-out'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#ffffff';
              e.currentTarget.style.color = '#000000';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            ✕
          </button>

          <div 
            className="modal-content text-center position-relative" 
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '920px',
              width: '100%',
              backgroundColor: 'transparent',
              border: 'none',
              boxShadow: 'none',
              position: 'relative'
            }}
          >
            <img 
              src={getDocumentUrl(selectedImage.image_path)} 
              alt={selectedImage.title || "Gallery View"} 
              style={{ 
                maxWidth: '100%', 
                maxHeight: '78vh', 
                borderRadius: '12px', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                objectFit: 'contain'
              }} 
            />
            {selectedImage.title && (
              <p className="mt-3 text-white fw-bold" style={{ fontSize: '1.1rem', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                {selectedImage.title}
              </p>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default IefGallery;
