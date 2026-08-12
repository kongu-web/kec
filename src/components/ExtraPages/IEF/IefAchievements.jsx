import React, { useState, useEffect } from 'react';
import './IEF.css';
import Navbar2 from './navbar';
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');
const API = process.env.REACT_APP_API_URL || API_URL;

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
      
      <div className="ief-page" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
        {/* Dynamic Background Glows */}
        <div className="tech-glow glow-1"></div>
        <div className="tech-glow glow-2"></div>

        {/* Hero Section */}
        <div className="container ief-gallery-container">
          <div className="text-center mb-4">
            <h1 className="hero-title ief-gallery-hero-title">
              IEF <span style={{ color: '#009edb' }}>ACHIEVEMENTS</span>
            </h1>
            <p className="hero-subtitle ief-gallery-hero-subtitle">
              Key awards, recognitions, hackathon triumphs, and milestone achievements of Kongu Engineering College Innovation &amp; Entrepreneurship Forum.
            </p>
            <div style={{ height: '3px', width: '80px', backgroundColor: '#009edb', margin: '15px auto 0 auto', borderRadius: '2px' }}></div>
          </div>

          {/* Achievements Content */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading achievements...</span>
              </div>
              <p className="mt-3 text-muted">Loading IEF achievements...</p>
            </div>
          ) : achievements.length === 0 ? (
            <div className="text-center py-5 my-5 border rounded-4 bg-light shadow-sm" style={{ maxWidth: '600px', margin: '0 auto' }}>
              <i className="fas fa-file-pdf fa-3x text-secondary mb-3"></i>
              <h4 className="fw-bold text-dark">Not Uploaded Yet</h4>
              <p className="text-muted mb-0">No achievement documents uploaded yet.</p>
            </div>
          ) : (
            <div className="row g-4 mt-2 justify-content-center">
              {achievements
                .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0) || (b.id - a.id))
                .map((item) => (
                <div key={item.id} className="col-12 col-md-6 col-lg-4">
                  <div 
                    className="card h-100 border-0 shadow-sm overflow-hidden" 
                    style={{ 
                      borderRadius: '14px', 
                      backgroundColor: '#fff',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      borderTop: '4px solid #009edb'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.06)';
                    }}
                  >
                    <div className="card-body p-4 d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex items-center justify-content-between mb-3">
                          <div 
                            className="rounded-circle d-flex align-items-center justify-content-center"
                            style={{ width: '48px', height: '48px', backgroundColor: '#e6f5fc', color: '#009edb' }}
                          >
                            <i className="fas fa-file-pdf fa-lg"></i>
                          </div>
                          <span className="badge bg-light text-secondary border px-2.5 py-1 rounded-pill" style={{ fontSize: '0.75rem' }}>
                            PDF Document
                          </span>
                        </div>
                        <h5 className="fw-bold text-dark mb-3" style={{ fontSize: '1.05rem', lineHeight: '1.4', color: '#303877' }}>
                          {item.title}
                        </h5>
                      </div>
                      
                      <div className="pt-3 border-top mt-3">
                        <a 
                          href={`${API}${item.pdf_path}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn w-100 d-flex align-items-center justify-content-center gap-2 font-semibold text-white py-2.5"
                          style={{ 
                            backgroundColor: '#009edb', 
                            borderRadius: '10px', 
                            fontSize: '0.9rem',
                            textDecoration: 'none',
                            transition: 'background-color 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0082b6'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#009edb'}
                        >
                          <i className="fas fa-external-link-alt"></i> View PDF Document
                        </a>
                      </div>
                    </div>
                  </div>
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
