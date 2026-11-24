import React, { useState, useEffect } from 'react';
import './CellClubTemplate.css';
import { Link } from 'react-router-dom';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import { FaPhoneAlt, FaEnvelope, FaExternalLinkAlt, FaCalendarAlt, FaHistory, FaUsers, FaChevronRight, FaBullseye, FaCheckCircle, FaCamera, FaImages, FaTimes, FaExpand, FaGraduationCap } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

/**
 * CellClubTemplate Component
 * 
 * A generic template for clubs and cells that don't need a specialized layout.
 */
const CellClubTemplate = ({
    id,
    name = "Cell / Club Name",
    coordinators = [],
    student_coordinators = [],
    about = "Aim and objectives will be described here.",
    objectives = [],
    activitiesSummary = { "2025-26": 0, "2024-25": 0, "2023-24": 0 },
    eventDetails = [],
    gallery = [],
    reports = [],
    otherDetails = "",
    heroImage = null
}) => {
    const [dynamicEvents, setDynamicEvents] = useState([]);
    const [dynamicGallery, setDynamicGallery] = useState([]);
    const [dynamicClub, setDynamicClub] = useState(null);
    const [activeYear, setActiveYear] = useState('');
    const [lightboxImage, setLightboxImage] = useState(null);
    const [activeGalleryFilter, setActiveGalleryFilter] = useState('All');

    // Lock background scroll when lightbox modal is open
    useEffect(() => {
        if (lightboxImage) {
            const originalBodyOverflow = document.body.style.overflow;
            const originalHtmlOverflow = document.documentElement.style.overflow;
            const originalTouchAction = document.body.style.touchAction;

            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
            document.body.style.touchAction = 'none';

            const handleKeyDown = (e) => {
                if (e.key === 'Escape') setLightboxImage(null);
            };
            window.addEventListener('keydown', handleKeyDown);

            return () => {
                document.body.style.overflow = originalBodyOverflow || '';
                document.documentElement.style.overflow = originalHtmlOverflow || '';
                document.body.style.touchAction = originalTouchAction || '';
                window.removeEventListener('keydown', handleKeyDown);
            };
        }
    }, [lightboxImage]);

    useEffect(() => {
        if (!id) return;
        const fetchDynamicData = async () => {
            try {
                const API = API_URL;
                const [eventsResp, galleryResp, clubsResp] = await Promise.all([
                    fetch(`${API}/kec/student-centric?club_id=${id}`),
                    fetch(`${API}/kec/student-centric/gallery?club_id=${id}`),
                    fetch(`${API}/kec/student-centric/clubs`)
                ]);
                if (eventsResp.ok) {
                    const data = await eventsResp.json();
                    setDynamicEvents(data);
                }
                if (galleryResp.ok) {
                    const gData = await galleryResp.json();
                    setDynamicGallery(gData.map(g => ({
                        ...g,
                        src: `${API}${g.image_path}`
                    })));
                }
                if (clubsResp.ok) {
                    const clubsList = await clubsResp.json();
                    const cleanId = (id || '').trim().toLowerCase();
                    const matched = (clubsList || []).find(c => (c.id || '').trim().toLowerCase() === cleanId);
                    if (matched) {
                        setDynamicClub(matched);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch dynamic data:", err);
            }
        };
        fetchDynamicData();
    }, [id]);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
        window.scrollTo(0, 0);
    }, []);

    const getMergedEventDetails = () => {
        const merged = JSON.parse(JSON.stringify(eventDetails || []));
        
        dynamicEvents.forEach(dev => {
            const yearStr = dev.year;
            let yearBucket = merged.find(y => y.year === yearStr);
            if (!yearBucket) {
                yearBucket = { year: yearStr, events: [] };
                merged.push(yearBucket);
            }
            // Check if this event is already present statically to avoid duplicates
            const isDuplicate = yearBucket.events.some(
                e => e.name === dev.name && e.date === dev.date
            );
            if (!isDuplicate) {
                yearBucket.events.push({
                    name: dev.name,
                    date: dev.date,
                    details: dev.details,
                    isDynamic: true
                });
            }
        });

        merged.forEach(yearBucket => {
            const indexedEvents = yearBucket.events.map((e, idx) => ({ ...e, originalIndex: idx }));
            indexedEvents.sort((a, b) => {
                const aDyn = !!a.isDynamic;
                const bDyn = !!b.isDynamic;
                if (aDyn !== bDyn) {
                    return aDyn ? 1 : -1; // Static first, dynamic last
                }
                return a.originalIndex - b.originalIndex; // Maintain order
            });
            yearBucket.events = indexedEvents.map(({ originalIndex, ...e }) => e);
        });

        merged.sort((a, b) => b.year.localeCompare(a.year));
        return merged;
    };


    const mergedEventDetails = getMergedEventDetails();
    const availableYears = mergedEventDetails.map(item => item.year);

    useEffect(() => {
        if (availableYears.length > 0 && !activeYear) {
            setActiveYear(availableYears[0]);
        }
    }, [availableYears, activeYear]);

    const getMergedSummary = () => {
        const summary = { ...activitiesSummary };
        mergedEventDetails.forEach(y => {
            summary[y.year] = Math.max(summary[y.year] || 0, (y.events || []).length);
        });
        return summary;
    };
    const mergedSummary = getMergedSummary();

    let finalCoordinators = coordinators;
    if (dynamicClub && dynamicClub.coordinators !== null && dynamicClub.coordinators !== undefined) {
        try {
            const parsed = typeof dynamicClub.coordinators === 'string'
                ? JSON.parse(dynamicClub.coordinators)
                : dynamicClub.coordinators;
            if (Array.isArray(parsed) && parsed.length > 0) {
                finalCoordinators = parsed;
            }
        } catch (e) {}
    }

    return (
        <div className="cell-club-container">
            <Navbar />

            {/* Hero Section */}
            <header 
                className="cell-club-hero" 
                data-aos="fade"
                style={heroImage ? { backgroundImage: `url(${heroImage})` } : {}}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <div className="hero-flex-layout">
                        <div className="hero-title-group">
                            <h1 data-aos="fade-up">{name}</h1>
                            <div className="hero-actions-group" data-aos="fade-up" data-aos-delay="200">
                                <Link to="/student-centric-activities" className="back-to-all-btn">
                                    <FaChevronRight className="rotate-180" /> Back to All Clubs & Cells
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Aim & Objectives */}
            {((about && about !== "Aim and objectives will be described here.") || (objectives && objectives.length > 0)) && (
                <section className="cc-section" id="about">
                     <div className="cc-about-card" data-aos="fade-up">
                        <div className="cc-about-content">
                            <h2><FaBullseye /> Aim & Objectives</h2>
                            <p className="cc-intro-text">{about}</p>
                            
                            {objectives && objectives.length > 0 && (
                                <div className="cc-objectives-list">
                                    {objectives.map((obj, idx) => (
                                        <div key={idx} className="cc-objective-item" data-aos="fade-up" data-aos-delay={idx * 100}>
                                            <div className="status-icon"><FaCheckCircle /></div>
                                            <p>{obj}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* Coordinators */}
            {finalCoordinators && finalCoordinators.length > 0 && (
                <section className="cc-section bg-light" id="coordinators">
                    <div className="cc-section-header" data-aos="fade-up">
                        <h2>Our Coordinators</h2>
                    </div>
                    <div className="cc-coordinators-grid">
                        {finalCoordinators.map((coord, index) => (
                            <div className="coordinator-profile-card faculty-coord-card" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="profile-img-container">
                                    {coord.image ? (
                                        <img 
                                            src={coord.image.startsWith('http') || coord.image.startsWith('data:') ? coord.image : `${API_URL}${coord.image}`} 
                                            alt={coord.name} 
                                        />
                                    ) : (
                                        <div className="default-avatar faculty-avatar"><FaUsers /></div>
                                    )}
                                </div>
                                <div className="profile-details">
                                    <h4>{coord.name}</h4>
                                    <span className="profile-designation" style={{ color: '#0284c7', fontWeight: '700' }}>{coord.designation || 'Coordinator'}</span>
                                    <div className="profile-dept-contact-row">
                                        {coord.dept && <p className="profile-dept">{coord.dept}</p>}
                                        {(coord.phone || coord.email) && (
                                            <div className="profile-contacts">
                                                {coord.phone && (
                                                    <a href={`tel:${coord.phone}`} title={`Call ${coord.phone}`} className="contact-link">
                                                        <FaPhoneAlt className="contact-icon" />
                                                        <span className="contact-text">{coord.phone}</span>
                                                    </a>
                                                )}
                                                {coord.email && (
                                                    <a href={`mailto:${coord.email}`} title={`Email ${coord.email}`} className="contact-link">
                                                        <FaEnvelope className="contact-icon" />
                                                        <span className="contact-text">{coord.email}</span>
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Office Bearers */}
            {student_coordinators && student_coordinators.length > 0 && (
                <section className="cc-section bg-light" id="office-bearers" style={{ paddingTop: '10px' }}>
                    <div className="cc-section-header" data-aos="fade-up">
                        <h2>Office Bearers</h2>
                    </div>
                    <div className="cc-coordinators-grid">
                        {student_coordinators.map((coord, index) => {
                            const designation = coord.position || coord.role || "Office Bearer";
                            const deptText = coord.dept || coord.department || "";
                            const rollNo = coord.roll_no || coord.roll_number || "";

                            return (
                                <div className="coordinator-profile-card student-coord-card" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                    <div className="profile-img-container student-avatar-container">
                                        {coord.image ? (
                                            <img 
                                                src={coord.image.startsWith('http') || coord.image.startsWith('data:') ? coord.image : `${API_URL}${coord.image}`} 
                                                alt={coord.name} 
                                            />
                                        ) : (
                                            <div className="default-avatar student-avatar"><FaGraduationCap /></div>
                                        )}
                                    </div>
                                    <div className="profile-details">
                                        <h4>{coord.name}</h4>
                                        <span className="profile-designation" style={{ color: '#059669', fontWeight: '700' }}>
                                            {designation}
                                        </span>
                                        <div className="profile-office-bearer-meta" style={{ marginTop: '5px', display: 'flex', flexDirection: 'column', gap: '3px', fontSize: '0.84rem' }}>
                                            {rollNo && (
                                                <div className="profile-meta-item" style={{ color: '#64748b', lineHeight: 1.35 }}>
                                                    <span style={{ fontWeight: '600', color: '#475569' }}>Roll No: </span>
                                                    <span style={{ color: '#0f172a', fontWeight: '500' }}>{rollNo}</span>
                                                </div>
                                            )}
                                            {deptText && (
                                                <div className="profile-meta-item" style={{ color: '#64748b', lineHeight: 1.35 }}>
                                                    <span style={{ fontWeight: '600', color: '#475569' }}>Department: </span>
                                                    <span style={{ color: '#0f172a', fontWeight: '500' }}>{deptText}</span>
                                                </div>
                                            )}
                                            {(coord.phone || coord.email) && (
                                                <div className="profile-contacts" style={{ marginTop: '4px' }}>
                                                    {coord.phone && (
                                                        <a href={`tel:${coord.phone}`} title={`Call ${coord.phone}`} className="contact-link student-contact-link">
                                                            <FaPhoneAlt className="contact-icon" />
                                                            <span className="contact-text">{coord.phone}</span>
                                                        </a>
                                                    )}
                                                    {coord.email && (
                                                        <a href={`mailto:${coord.email}`} title={`Email ${coord.email}`} className="contact-link student-contact-link">
                                                            <FaEnvelope className="contact-icon" />
                                                            <span className="contact-text">{coord.email}</span>
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Activity Summary */}
            {mergedSummary && Object.values(mergedSummary).some(count => count > 0) && (
                <section className="activity-summary-section">
                    <div className="cc-section-header" data-aos="fade-up" style={{ color: 'white', textAlign: 'center' }}>
                        <h2 style={{ color: 'white' }}>Activity Summary</h2>
                        <p style={{ color: 'rgba(255,255,255,0.7)', marginLeft: 'auto', marginRight: 'auto' }}>Programs conducted over the last three academic years</p>
                    </div>
                    <div className="summary-stat-grid">
                        {Object.entries(mergedSummary)
                            .filter(([_, count]) => count > 0)
                            .map(([year, count], index) => (
                            <div className="stat-card" key={year} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="club-stat-value">{count}</div>
                                <div className="stat-label">
                                    <span className="year-label">{year}</span>
                                    <span className="desc-label">Programs Conducted</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Event Details */}
            {mergedEventDetails && mergedEventDetails.length > 0 && (
                <section className="cc-section cc-events-section" id="events">
                    <div className="cc-section-header" data-aos="fade-up">
                        <h2>Event Details</h2>
                        <p>Comprehensive list of activities and achievements</p>
                    </div>

                    <div className="year-tabs" data-aos="fade-up">
                        {availableYears.map(year => (
                            <button
                                key={year}
                                className={`year-tab ${activeYear === year ? 'active' : ''}`}
                                onClick={() => setActiveYear(year)}
                            >
                                {year}
                            </button>
                        ))}
                    </div>

                    <div className="event-list-container" data-aos="fade-up">
                        {mergedEventDetails.find(ed => ed.year === activeYear)?.events.map((event, idx) => {
                            const eventPhotoCount = dynamicGallery.filter(g => 
                                g.event_name && g.event_name.trim().toLowerCase() === event.name?.trim().toLowerCase()
                            ).length;

                            return (
                                <div className="event-item-card" key={idx}>
                                    <div className="event-sno">{event.sno || idx + 1}</div>
                                    <div className="event-main-info">
                                        <h4 className="event-title">{event.name}</h4>
                                        <div className="event-meta">
                                            <span className="event-date-tag"><FaCalendarAlt /> {event.date}</span>
                                        </div>
                                        {event.details && <p className="event-description">{event.details}</p>}
                                    </div>
                                </div>
                            );
                        }) || (
                            <div className="no-events-placeholder">
                                <FaHistory size={40} />
                                <p>No events recorded for this academic year.</p>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Reports Section */}
            {((reports && reports.length > 0) || otherDetails) && (
                <section className="cc-section bg-light" id="reports">
                    <div className="cc-section-header" data-aos="fade-up">
                        <h2>Reports & Documentation</h2>
                        <p>Official reports and relevant details of cell activities</p>
                    </div>
                    <div className="resources-links-grid">
                        {reports && reports.map((report, index) => (
                            <a 
                                href={report.link} 
                                className="resource-link-btn" 
                                key={index} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                data-aos="fade-up" 
                                data-aos-delay={index * 50}
                            >
                                <span>{report.title}</span>
                                <FaExternalLinkAlt className="external-link-icon" />
                            </a>
                        ))}
                        {otherDetails && (
                            <div className="other-details-card" data-aos="fade-up">
                                <h3>Other Information</h3>
                                <p style={{ fontWeight: 700, color: '#1e293b' }}>{otherDetails}</p>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Gallery Section */}
            {(() => {
                const staticImgs = (gallery || []).map(img => typeof img === 'string' ? { src: img, event_name: 'Club Highlights' } : img);
                const mergedGallery = [...staticImgs, ...dynamicGallery];
                if (mergedGallery.length === 0) return null;

                // Extract unique trimmed event names
                const eventNames = Array.from(new Set(
                    dynamicGallery.map(g => g.event_name ? g.event_name.trim() : null).filter(Boolean)
                ));

                let displayedGallery = mergedGallery;
                if (activeGalleryFilter === 'Static') {
                    displayedGallery = staticImgs;
                } else if (activeGalleryFilter !== 'All') {
                    displayedGallery = mergedGallery.filter(g => 
                        g.event_name && g.event_name.trim().toLowerCase() === activeGalleryFilter.trim().toLowerCase()
                    );
                }

                return (
                    <section className="cc-section gallery-section-enhanced" id="gallery">
                        <div className="cc-section-header" data-aos="fade-up">
                            <h2>Gallery</h2>
                            <p>Moments captured from our various events and sessions</p>
                        </div>

                        {/* Interactive Gallery Filter Buttons by Event Name */}
                        <div className="gallery-filter-container" data-aos="fade-up">
                            <button
                                type="button"
                                className={`gallery-filter-btn ${activeGalleryFilter === 'All' ? 'active' : ''}`}
                                onClick={() => setActiveGalleryFilter('All')}
                            >
                                <FaImages /> All Gallery Photos
                            </button>

                            {/* Event Name Filter Buttons */}
                            {eventNames.map(eventName => (
                                <button
                                    key={eventName}
                                    type="button"
                                    className={`gallery-filter-btn ${activeGalleryFilter === eventName ? 'active' : ''}`}
                                    onClick={() => setActiveGalleryFilter(eventName)}
                                >
                                    {eventName}
                                </button>
                            ))}

                            {staticImgs.length > 0 && (
                                <button
                                    type="button"
                                    className={`gallery-filter-btn ${activeGalleryFilter === 'Static' ? 'active' : ''}`}
                                    onClick={() => setActiveGalleryFilter('Static')}
                                >
                                    <FaHistory /> Club Highlights
                                </button>
                            )}
                        </div>

                        <div className="gallery-grid">
                            {displayedGallery.map((imgObj, index) => {
                                const imgSrc = typeof imgObj === 'string' ? imgObj : imgObj.src;
                                const evtTitle = typeof imgObj === 'string' ? '' : imgObj.event_name;
                                return (
                                    <div 
                                        className="gallery-card interactive-gallery-card" 
                                        key={index} 
                                        data-aos="zoom-in" 
                                        data-aos-delay={index * 50}
                                        onClick={() => setLightboxImage(imgSrc)}
                                    >
                                        <img src={imgSrc} alt={`${name} Gallery ${index}`} />
                                        {evtTitle && (
                                            <div className="gallery-card-badge">
                                                {evtTitle}
                                            </div>
                                        )}
                                        <div className="gallery-overlay">
                                            <FaExpand className="expand-icon" />
                                            <span>Click to View</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                );
            })()}

            {/* Lightbox Modal */}
            {lightboxImage && (
                <div className="cc-lightbox-modal" onClick={() => setLightboxImage(null)}>
                    <div className="cc-lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="cc-lightbox-close" onClick={() => setLightboxImage(null)}>
                            <FaTimes />
                        </button>
                        <img src={lightboxImage} alt="Event Gallery Fullview" className="cc-lightbox-img" />
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default CellClubTemplate;
