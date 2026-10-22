import React, { useState, useEffect } from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import { 
  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaQuoteLeft, 
  FaCalendarAlt, FaImages, FaTimes, FaChevronLeft, 
  FaChevronRight, FaExpand 
} from 'react-icons/fa';
import deanPhoto from '../../assets/images/faculty_images/chemical/kannan.webp';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://localhost:8000'
  : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const DeanOffice = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lightbox state
  const [activeLightbox, setActiveLightbox] = useState(null); // { photos: [], currentIndex: 0 }

  useEffect(() => {
    const fetchDeanEvents = async () => {
      try {
        const res = await fetch(`${API_URL}/kec/dean-programs/events`);
        if (res.ok) {
          const data = await res.json();
          setEvents(Array.isArray(data) ? data : []);
        } else {
          setEvents([]);
        }
      } catch (err) {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDeanEvents();
  }, []);

  // Lock scroll when lightbox is open
  useEffect(() => {
    if (activeLightbox) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [activeLightbox]);

  const openLightbox = (photos, index = 0) => {
    if (!photos || photos.length === 0) return;
    setActiveLightbox({ photos, currentIndex: index });
  };

  const closeLightbox = () => {
    setActiveLightbox(null);
  };

  const handlePrevPhoto = (e) => {
    e.stopPropagation();
    if (!activeLightbox) return;
    const { photos, currentIndex } = activeLightbox;
    const newIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
    setActiveLightbox({ photos, currentIndex: newIndex });
  };

  const handleNextPhoto = (e) => {
    e.stopPropagation();
    if (!activeLightbox) return;
    const { photos, currentIndex } = activeLightbox;
    const newIndex = currentIndex === photos.length - 1 ? 0 : currentIndex + 1;
    setActiveLightbox({ photos, currentIndex: newIndex });
  };

  const getFullImageUrl = (path) => {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    return `${API_URL}${path}`;
  };

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '';
    // If it's standard YYYY-MM-DD from date picker
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      try {
        const [year, month, day] = dateStr.split('-');
        const dateObj = new Date(year, parseInt(month, 10) - 1, day);
        return dateObj.toLocaleDateString('en-US', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        });
      } catch (e) {
        return dateStr;
      }
    }
    return dateStr;
  };

  return (
    <StudentWelfareLayout
      title="Office of the Dean - Student Affairs"
      subtitle="Fostering student success, campus harmony, and individual development through supportive leadership and proactive student welfare."
    >
      {/* SECTION 1: DEAN PROFILE & INTRODUCTION */}
      <div className="sw-card" data-aos="fade-up">
        <div className="sw-profile-grid">
          {/* Photo & Quick Contacts */}
          <div className="sw-profile-photo-box">
            <img src={deanPhoto} alt="Dr. K. Kannan - Dean (Student Affairs)" className="sw-profile-img" />
            <h3 className="sw-profile-name">Dr. K. Kannan</h3>
            <p className="sw-profile-designation">Dean (Student Affairs)</p>
            <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 15px' }}>M.Tech., Ph.D.</p>

            <div className="sw-contact-badge-list">
              <div className="sw-contact-badge">
                <FaEnvelope style={{ color: '#009edb' }} />
                <span>dean.students@kongu.edu</span>
              </div>
              <div className="sw-contact-badge">
                <FaPhoneAlt style={{ color: '#10b981' }} />
                <span>+91 (04294) 226520</span>
              </div>
              <div className="sw-contact-badge">
                <FaMapMarkerAlt style={{ color: '#ef4444' }} />
                <span>Admin Block, First Floor (Room 108)</span>
              </div>
              <div className="sw-contact-badge">
                <FaClock style={{ color: '#f59e0b' }} />
                <span>Student Hours: 3:30 PM - 5:00 PM</span>
              </div>
            </div>
          </div>

          {/* Introduction & Message */}
          <div>
            <div className="sw-section-header">
              <h2>Introduction</h2>
              <p>Vision and role of the Student Affairs &amp; Welfare Directorate</p>
            </div>
            <p style={{ lineHeight: '1.7', fontSize: '15px', color: '#475569' }}>
              The <strong>Office of the Dean (Student Affairs &amp; Welfare)</strong> at Kongu Engineering College serves as the chief facilitator for all student-centric services, rights, safety, and campus engagement. The office acts as an approachable bridge between the student community, the faculty, and the college administration.
            </p>
            <p style={{ lineHeight: '1.7', fontSize: '15px', color: '#475569' }}>
              From overseeing 27+ clubs and technical societies to managing student grievance mechanisms, hostel welfare, health services, and recreational avenues, the office is committed to ensuring that every student thrives in an inclusive, safe, and intellectually stimulating environment.
            </p>

            <div className="sw-section-header" style={{ marginTop: '35px' }}>
              <h2>Dean's Message</h2>
              <p>A personal message to all students of KEC</p>
            </div>
            <div
              style={{
                background: '#f8fafc',
                borderLeft: '4px solid #009edb',
                padding: '24px 28px',
                borderRadius: '0 12px 12px 0',
                position: 'relative',
                color: '#334155',
                lineHeight: '1.8'
              }}
            >
              <FaQuoteLeft style={{ color: '#cbd5e1', fontSize: '28px', marginBottom: '14px' }} />
              <p style={{ margin: '0 0 14px', fontSize: '15px', color: '#334155', lineHeight: '1.8' }}>
                Student life is an integral part of holistic education, shaping character, leadership, and social responsibility to face the professional competence.
              </p>
              <p style={{ margin: '0 0 14px', fontSize: '15px', color: '#334155', lineHeight: '1.8' }}>
                The Office of Student Affairs is committed to fostering a safe, inclusive, and vibrant campus environment that promotes student well-being, creativity, teamwork, and personal growth. Through cultural, technical, sports, and social engagement activities, we strive to empower students to discover their potential, develop leadership skills, and become responsible citizens.
              </p>
              <p style={{ margin: '0 0 14px', fontSize: '15px', color: '#334155', lineHeight: '1.8' }}>
                Let us work together to build a supportive campus community where every student is encouraged to participate, innovate, excel, and lead.
              </p>
              <p style={{ margin: '0 0 16px', fontSize: '15px', color: '#334155', lineHeight: '1.8' }}>
                Together, let us make student life meaningful, enriching, and transformative.
              </p>
              <p style={{ margin: 0, fontWeight: '700', color: '#303877', fontStyle: 'normal', textAlign: 'left', fontSize: '15px' }}>
                — Dr. K.Kannan, Dean (Student Affairs)
              </p>
            </div>

            {/* Core Responsibilities Box */}
            <div style={{ marginTop: '30px' }}>
              <div className="sw-section-header" style={{ marginBottom: '18px' }}>
                <h2>Key Focus Areas</h2>
                <p>Core pillars of student welfare and campus life development</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '10px' }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px', color: '#303877' }}>Holistic Mentoring</h4>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>Individual care via dedicated faculty mentors and student counsellors.</p>
                </div>
                <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '10px' }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px', color: '#303877' }}>Campus Vibrancy</h4>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>Supporting student leadership across clubs, arts, sports, and cultural festivals.</p>
                </div>
                <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '10px' }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px', color: '#303877' }}>Safety &amp; Well-being</h4>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>Zero-tolerance anti-ragging measures, medical aid, and fair grievance redressal.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: DEAN OFFICE EVENTS & PROGRAMS */}
      {!loading && events.length > 0 && (
        <div className="sw-card" data-aos="fade-up" style={{ marginTop: '35px' }}>
          <div className="sw-section-header">
            <h2>Events &amp; Programs</h2>
            <p>Key student initiatives, developmental workshops, and leadership events organized by the Dean Office</p>
          </div>

          <div className="sw-events-list">
            {events.map((event, idx) => {
              const hasGallery = Array.isArray(event.gallery) && event.gallery.length > 0;

              return (
                <div className="sw-event-card" key={event.id || idx} data-aos="fade-up" data-aos-delay={idx * 80}>
                  {/* Body */}
                  <div className="sw-event-body">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                      <h3 className="sw-event-title" style={{ margin: 0 }}>{event.title}</h3>
                      {(event.date || event.academic_year) && (
                        <span 
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: '#e0f2fe',
                            color: '#0369a1',
                            fontSize: '12.5px',
                            fontWeight: '700',
                            padding: '5px 14px',
                            borderRadius: '20px'
                          }}
                        >
                          <FaCalendarAlt style={{ color: '#009edb' }} />
                          <span>{formatDisplayDate(event.date) || event.academic_year}</span>
                        </span>
                      )}
                    </div>

                    {event.description && (
                      <p className="sw-event-desc">{event.description}</p>
                    )}

                    {/* Event Photo Gallery */}
                    {hasGallery && (
                      <div className="sw-event-gallery-section">
                        <h4 className="sw-event-gallery-header">
                          <FaImages style={{ color: '#009edb' }} />
                          <span>Event Gallery</span>
                        </h4>

                        <div className="sw-event-gallery-grid">
                          {event.gallery.map((photoPath, photoIdx) => {
                            const photoSrc = getFullImageUrl(photoPath);
                            return (
                              <div
                                key={photoIdx}
                                className="sw-event-gallery-item"
                                onClick={() => openLightbox(event.gallery, photoIdx)}
                                title="Click to view full photo"
                              >
                                <img
                                  src={photoSrc}
                                  alt={`${event.title} - ${photoIdx + 1}`}
                                  className="sw-event-gallery-img"
                                />
                                <div className="sw-event-gallery-overlay">
                                  <FaExpand />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* LIGHTBOX MODAL */}
      {activeLightbox && (
        <div className="sw-lightbox-overlay" onClick={closeLightbox}>
          <div className="sw-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="sw-lightbox-close" onClick={closeLightbox} title="Close">
              <FaTimes />
            </button>

            <img
              src={getFullImageUrl(activeLightbox.photos[activeLightbox.currentIndex])}
              alt={`Gallery preview ${activeLightbox.currentIndex + 1}`}
              className="sw-lightbox-img"
            />

            {activeLightbox.photos.length > 1 && (
              <>
                <button
                  className="sw-lightbox-nav sw-lightbox-prev"
                  onClick={handlePrevPhoto}
                  title="Previous Photo"
                >
                  <FaChevronLeft />
                </button>
                <button
                  className="sw-lightbox-nav sw-lightbox-next"
                  onClick={handleNextPhoto}
                  title="Next Photo"
                >
                  <FaChevronRight />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </StudentWelfareLayout>
  );
};

export default DeanOffice;
