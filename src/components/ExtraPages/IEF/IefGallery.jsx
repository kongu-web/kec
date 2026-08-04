import React, { useState, useEffect } from 'react';
import './IEF.css';
import Navbar2 from './navbar';
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');
const API = process.env.REACT_APP_API_URL || API_URL;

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
        <div className="container py-5" style={{ marginTop: '20px' }}>
          <div className="text-center mb-5">
            <div className="hero-tag d-inline-block px-3 py-1 mb-2" style={{ borderRadius: '20px', backgroundColor: 'rgba(0, 158, 219, 0.1)', color: '#009edb', fontWeight: '600', fontSize: '0.85rem' }}>
              Visual Showcase
            </div>
            <h1 className="hero-title" style={{ fontSize: '2.5rem', fontWeight: '700', color: '#303877' }}>
              IEF <span style={{ color: '#009edb' }}>Event &amp; Activity Gallery</span>
            </h1>
            <p className="hero-subtitle mx-auto" style={{ maxWidth: '700px', color: '#555', fontSize: '1rem', lineHeight: '1.6' }}>
              Glimpses of innovation hackathons, entrepreneurship development programs, prototype expos, and startup incubation milestones at Kongu Engineering College.
            </p>
            <div style={{ height: '3px', width: '80px', backgroundColor: '#009edb', margin: '20px auto 0 auto', borderRadius: '2px' }}></div>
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
            <div className="text-center py-5 my-5 border rounded-3 bg-light" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <i className="fas fa-images fa-3x text-secondary mb-3"></i>
              <h4 className="fw-bold text-dark">No Gallery Images Available</h4>
              <p className="text-muted mb-0">Gallery photos will appear here once uploaded by the administration.</p>
            </div>
          ) : (
            <div className="row g-4">
              {galleryImages.map((item) => (
                <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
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
                    <div className="position-relative overflow-hidden" style={{ height: '200px', backgroundColor: '#f5f5f5' }}>
                      <img 
                        src={`${API}${item.image_path}`} 
                        alt={item.title || "IEF Gallery Photo"} 
                        className="w-full h-full"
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
                      <div className="card-body p-3">
                        <h6 className="card-title mb-0 fw-semibold text-truncate" title={item.title} style={{ color: '#303877', fontSize: '0.9rem' }}>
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
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
        >
          <div 
            className="modal-content text-center position-relative" 
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '900px',
              width: '100%',
              backgroundColor: 'transparent',
              border: 'none',
              boxShadow: 'none'
            }}
          >
            <button 
              type="button" 
              onClick={closeModal}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                backgroundColor: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '2rem',
                cursor: 'pointer'
              }}
            >
              &times;
            </button>
            <img 
              src={`${API}${selectedImage.image_path}`} 
              alt={selectedImage.title || "Gallery View"} 
              style={{ 
                maxWidth: '100%', 
                maxHeight: '75vh', 
                borderRadius: '8px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                objectFit: 'contain'
              }} 
            />
            {selectedImage.title && (
              <p className="mt-3 text-white fw-medium" style={{ fontSize: '1.1rem' }}>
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
