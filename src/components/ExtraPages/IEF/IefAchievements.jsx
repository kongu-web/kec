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

const IefAchievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/kec/ief/achievements`)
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
      
      <div className="ief-page" style={{ minHeight: '80vh', paddingBottom: '80px' }}>
        {/* Dynamic Background Glows */}
        <div className="tech-glow glow-1"></div>
        <div className="tech-glow glow-2"></div>

        {/* Hero Section */}
        <div className="container ief-gallery-container">
          <div className="text-center mb-5">
            <h1 className="fw-bold mb-2" style={{ color: '#2b3054', fontSize: '2.2rem' }}>
              Achievements
            </h1>
            <p className="text-muted mx-auto" style={{ maxWidth: '650px', fontSize: '0.95rem' }}>
              Key awards, recognitions, hackathon triumphs, and milestone achievements of Kongu Engineering College Innovation &amp; Entrepreneurship Forum.
            </p>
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
            <div className="text-center py-5 my-5 border rounded-4 bg-light shadow-sm" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <i className="far fa-file-pdf fa-3x text-secondary mb-3"></i>
              <h4 className="fw-bold text-dark">Not Uploaded Yet</h4>
              <p className="text-muted mb-0">No achievement documents uploaded yet.</p>
            </div>
          ) : (
            <div className="row g-3 justify-content-center" style={{ maxWidth: '900px', margin: '0 auto' }}>
              {achievements
                .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0) || (b.id - a.id))
                .map((item) => (
                <div key={item.id} className="col-12 col-sm-6 col-md-4" style={{ maxWidth: '270px' }}>
                  <a 
                    href={getDocumentUrl(item.pdf_path)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-decoration-none d-block h-100"
                  >
                    <div 
                      className="px-3 py-2.5 bg-white border d-flex align-items-center h-100"
                      style={{ 
                        borderRadius: '10px',
                        borderColor: '#eef2f6',
                        boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                        transition: 'all 0.25s ease',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-3px)';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.08)';
                        e.currentTarget.style.borderColor = '#009edb';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.03)';
                        e.currentTarget.style.borderColor = '#eef2f6';
                      }}
                    >
                      <div className="d-flex align-items-center gap-2.5 overflow-hidden w-100">
                        <div 
                          className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                          style={{ width: '36px', height: '36px', backgroundColor: '#fdeded', color: '#e53935' }}
                        >
                          <i className="far fa-file-pdf"></i>
                        </div>
                        <span 
                          className="fw-semibold text-dark text-truncate" 
                          style={{ fontSize: '0.88rem', color: '#1e293b' }}
                          title={item.title}
                        >
                          {item.title}
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </>
  );
};

export default IefAchievements;
