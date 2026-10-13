import React, { useState, useEffect } from 'react';
import './CampusLife.css';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import Spinner from '../../Spinner';
import { Link, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

// React Icons
import {
    FaBook, FaUtensils, FaBed, FaHeartbeat, FaBasketballBall, FaWifi, FaBus,
    FaMusic, FaPalette, FaCamera, FaTheaterMasks, FaNewspaper, FaCode, FaLeaf, FaComments, FaChess, FaRocket,
    FaUniversity, FaUsers, FaTrophy, FaCalendarAlt, FaStar, FaGlobe, FaChevronRight,
    FaAmbulance, FaTint, FaStore, FaLandmark, FaEnvelope, FaBolt, FaTimes, FaShieldAlt, FaHeart
} from 'react-icons/fa';

// Importing Images (using existing assets)
import techImg from '../../../assets/images/WebAlbum/images/hackathon.webp';
import sportsImg from '../../../assets/images/WebAlbum/images/sports.webp';
import socialImg from '../../../assets/images/HomePage/healthcare.webp';
import gallery1 from '../../../assets/images/itpark.webp';
import gallery2 from '../../../assets/images/library.webp';
import gallery3 from '../../../assets/images/hostel.webp';
import gallery4 from '../../../assets/images/foodcourt.webp';
import gallery5 from '../../../assets/images/Events/E-Horizon-2025.webp';
import gallery6 from '../../../assets/images/Events/Pongal Celebration.webp';
import gallery7 from '../../../assets/images/Events/Kongu Trophy.webp';
import gallery8 from '../../../assets/images/WebAlbum/images/vinayagartemple.webp';
import enthusia from '../../../assets/images/WebAlbum/images/swaram2026.webp';

// Using placeholders for avatars if specific ones aren't available
// import avatar1 from '../../../assets/images/principal.webp';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const CampusLife = () => {
    const [loading, setLoading] = useState(true);
    const [showVideo, setShowVideo] = useState(false);
    const [dbFacilities, setDbFacilities] = useState([]);
    const [dbGallery, setDbGallery] = useState([]);
    const location = useLocation();

    const scrollToFacilitiesSection = (smooth = true) => {
        const doScroll = () => {
            const el = document.getElementById('facilities');
            if (el) {
                const headerEl = el.querySelector('.cl-section-header') || el;
                const navbarHeight = 125;
                const rect = headerEl.getBoundingClientRect();
                const targetY = rect.top + window.pageYOffset - navbarHeight;
                window.scrollTo({
                    top: Math.max(0, targetY),
                    behavior: smooth ? 'smooth' : 'auto'
                });
            }
        };

        doScroll();
        setTimeout(doScroll, 80);
        setTimeout(doScroll, 250);
        setTimeout(doScroll, 600);
    };

    useEffect(() => {
        const isFacilitiesTarget =
            location.pathname.includes('our-facilities') ||
            location.hash === '#facilities';

        if (!loading) {
            if (isFacilitiesTarget) {
                scrollToFacilitiesSection();
            } else {
                window.scrollTo({ top: 0, behavior: 'instant' });
            }
        }
    }, [loading, location.pathname, location.hash]);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });

        const handleHashScroll = () => {
            if (
                window.location.hash === '#facilities' ||
                window.location.pathname.includes('our-facilities')
            ) {
                scrollToFacilitiesSection();
            }
        };

        window.addEventListener('hashchange', handleHashScroll);

        const fetchFacilities = async () => {
            try {
                const resp = await fetch(`${API_URL}/kec/facilities`);
                if (resp.ok) {
                    const data = await resp.json();
                    if (Array.isArray(data)) {
                        setDbFacilities(data);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch facilities", err);
            }
        };
        fetchFacilities();

        const fetchGallery = async () => {
            try {
                const resp = await fetch(`${API_URL}/kec/facilities/gallery`);
                if (resp.ok) {
                    const data = await resp.json();
                    if (Array.isArray(data)) {
                        setDbGallery(data);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch gallery images", err);
            }
        };
        fetchGallery();

        const timer = setTimeout(() => setLoading(false), 1200);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('hashchange', handleHashScroll);
        };
    }, []);

    const facilities = [
        { icon: <FaBasketballBall />, name: "Physical Education", desc: "Indoor & outdoor facilities", color: "#f9d423", link: "/facilities/physicaldept" },
        { icon: <FaBook />, name: "Library", desc: "50,000+ books & digital resources", color: "#4facfe", link: "/facilities/library" },
        { icon: <FaBed />, name: "Hostels and Accommodation", desc: "Comfortable & secure accommodation", color: "#43e97b", link: "/facilities/hostelsandaccomodation" },
        { icon: <FaBus />, name: "Transport", desc: "Convenient bus services", color: "#e14fad", link: "/facilities/transport" },
        { icon: <FaHeartbeat />, name: "Dispensary", desc: "Medical care & pharmacy", color: "#ff6b6b", link: "/facilities/dispensary" },
        { icon: <FaWifi />, name: "WiFi Facility", desc: "High-speed internet everywhere", color: "#667eea" },
        { icon: <FaAmbulance />, name: "Ambulance", desc: "24/7 Emergency response", color: "#ff4757" },
        { icon: <FaUtensils />, name: "Foodcourt", desc: "Nutritious & diverse cuisine", color: "#f093fb" },
        { icon: <FaTint />, name: "RO Purifier", desc: "Clean drinking water", color: "#2ed573" },
        { icon: <FaStore />, name: "Amenity Centre", desc: "Stationery & daily needs", color: "#ffa502" },
        { icon: <FaLandmark />, name: "KVB Bank & ATM", desc: "On-campus banking facility", color: "#1e90ff" },
        { icon: <FaEnvelope />, name: "Post Office", desc: "Mail & postal services", color: "#ff6348" },
        { icon: <FaBolt />, name: "24 x 7 Power Supply", desc: "Uninterrupted power backup", color: "#ff9f43" },
    ];

    const getDbFacilityDetails = (heading) => {
        const text = (heading || '').toLowerCase().trim();
        let icon = <FaUniversity />;
        let color = "#303877";

        if (text.includes('transport') || text.includes('bus') || text.includes('cab') || text.includes('vehicle') || text.includes('van')) {
            icon = <FaBus />;
            color = "#e14fad";
        } else if ((text.includes('sport') && !text.includes('transport')) || text.includes('physical') || text.includes('athletic') || text.includes('gym')) {
            icon = <FaBasketballBall />;
            color = "#f9d423";
        } else if (text.includes('library') || text.includes('book') || text.includes('read')) {
            icon = <FaBook />;
            color = "#4facfe";
        } else if (text.includes('hostel') || text.includes('accomodation') || text.includes('accommodation') || text.includes('bed') || text.includes('room')) {
            icon = <FaBed />;
            color = "#43e97b";
        } else if (text.includes('medical') || text.includes('dispensary') || text.includes('health') || text.includes('ambulance') || text.includes('pharmacy') || text.includes('doctor')) {
            icon = <FaHeartbeat />;
            color = "#ff6b6b";
        } else if (text.includes('wifi') || text.includes('internet') || text.includes('wi-fi') || text.includes('network')) {
            icon = <FaWifi />;
            color = "#667eea";
        } else if (text.includes('ambulance') || text.includes('emergency')) {
            icon = <FaAmbulance />;
            color = "#ff4757";
        } else if (text.includes('food') || text.includes('canteen') || text.includes('mess') || text.includes('cafe') || text.includes('dining')) {
            icon = <FaUtensils />;
            color = "#f093fb";
        } else if (text.includes('water') || text.includes('ro ') || text.includes('purifier') || text.includes('drink')) {
            icon = <FaTint />;
            color = "#2ed573";
        } else if (text.includes('store') || text.includes('amenity') || text.includes('shop') || text.includes('stationery')) {
            icon = <FaStore />;
            color = "#ffa502";
        } else if (text.includes('bank') || text.includes('atm') || text.includes('money') || text.includes('finance') || text.includes('kvb')) {
            icon = <FaLandmark />;
            color = "#1e90ff";
        } else if (text.includes('post') || text.includes('mail') || text.includes('letter') || text.includes('postal')) {
            icon = <FaEnvelope />;
            color = "#ff6348";
        } else if (text.includes('power') || text.includes('electricity') || text.includes('backup') || text.includes('generator') || text.includes('volt') || text.includes('bolt') || text.includes('uninterrupted')) {
            icon = <FaBolt />;
            color = "#ff9f43";
        }
        return { icon, color };
    };

    const getMergedFacilities = () => {
        const dbMapped = dbFacilities.map(dbF => {
            const details = getDbFacilityDetails(dbF.heading);
            return {
                name: dbF.heading,
                desc: dbF.subheading,
                icon: details.icon,
                color: details.color,
                link: dbF.page_link
            };
        });

        return [...facilities, ...dbMapped];
    };

    const mergedFacilities = getMergedFacilities();


    const activities = [
        { title: "Cultural Events", desc: "Annual festivals, competitions, and celebrations showcasing diverse talents", img: enthusia, color: "#ff0080", link: "/student-centric-activities?category=Cultural" },
        { title: "Technical Clubs", desc: "Robotics, coding, innovation labs and hackathons for tech enthusiasts", img: techImg, color: "#00b09b", link: "/student-centric-activities?category=Technical" },
        { title: "Sports Tournaments", desc: "Inter-college competitions, athletics, and team sports throughout the year", img: sportsImg, color: "#fc4a1a", link: "/student-centric-activities" },
        { title: "Social Service", desc: "Community outreach programs and initiatives for social impact", img: socialImg, color: "#f7b733", link: "/student-centric-activities?category=Social" },
    ];

    const clubs = [
        { icon: <FaCode />, name: "Coding Forum", color: "#667eea", path: "/clubs/coding-forum" },
        { icon: <FaMusic />, name: "Cultural & Music", color: "#4facfe", path: "/clubs/cultural-music" },
        { icon: <FaPalette />, name: "Ravi Varma", color: "#a18cd1", path: "/clubs/ravi-varma-creative" },
        { icon: <FaCamera />, name: "Photography", color: "#43e97b", path: "/clubs/photography-design" },
        { icon: <FaLeaf />, name: "Pasumaivanam", color: "#fd1d1d", path: "/clubs/pasumaivanam" },
        { icon: <FaTrophy />, name: "Quiz Club", color: "#fbc2eb", path: "/clubs/quiz-club" },
        { icon: <FaRocket />, name: "Robotics", color: "#00c6ff", path: "/clubs/robotics-club" },
        { icon: <FaGlobe />, name: "Tamil Mandram", color: "#11998e", path: "/clubs/tamil-mandram" },
        { icon: <FaChess />, name: "Chess Club", color: "#f9d423", path: "/clubs/chess-club" },
        { icon: <FaNewspaper />, name: "Editorial Board", color: "#4facfe", path: "/clubs/editorial-board" },
        { icon: <FaShieldAlt />, name: "NCC", color: "#2c3e50", path: "/clubs/ncc" },
        { icon: <FaHeart />, name: "NSS", color: "#e74c3c", path: "/clubs/nss" },
    ];

    const highlights = [
        { icon: <FaUniversity />, title: "Modern Infrastructure", desc: "State-of-the-art classrooms, laboratories, and technology-enabled learning spaces.", color: "#e3f2fd", iconColor: "#1565c0" },
        { icon: <FaUsers />, title: "Vibrant Community", desc: "A diverse and inclusive community creating a rich cultural experience.", color: "#fff3e0", iconColor: "#ef6c00" },
        { icon: <FaTrophy />, title: "Sports Excellence", desc: "World-class sports facilities and coaching to nurture athletic talent.", color: "#e8f5e9", iconColor: "#2e7d32" },
    ];

    const stats = [
        { icon: <FaUsers />, count: "12,000+", label: "Active Students", color: "#e3f2fd", iconColor: "#1565c0" },
        { icon: <FaUniversity />, count: "150+", label: "Student Clubs", color: "#e8f5e9", iconColor: "#2e7d32" },
        { icon: <FaTrophy />, count: "25+", label: "Sports Teams", color: "#f3e5f5", iconColor: "#7b1fa2" },
        { icon: <FaCalendarAlt />, count: "500+", label: "Annual Events", color: "#fff3e0", iconColor: "#ef6c00" },
    ];

    const testimonials = [
        { name: "Sangeetha P", role: "Computer Science, 3rd Year", text: "The campus life here is incredible! From tech clubs to cultural events, there's always something exciting happening.", rating: 5 },
        { name: "Aravind Kumar", role: "Mech Engineering, 4th Year", text: "The sports facilities are world-class. I've represented the college at national level competitions thanks to their support.", rating: 5 },
        { name: "Priya Sharma", role: "MBA, 2nd Year", text: "The diversity on campus is beautiful. I've learned so much from peers from different backgrounds.", rating: 5 },
    ];
    
    // Only display images uploaded from Admin Panel (no static hardcoded images)
    const mergedGallery = dbGallery.map(img => ({
        url: img.image_url.startsWith('http') ? img.image_url : `${API_URL}${img.image_url}`,
        caption: img.caption || "Campus Life"
    }));

    return loading ? (
        <Spinner />
    ) : (
        <div className="campus-life-page">
            <Navbar />

            {/* Video Modal */}
            {showVideo && (
                <div className="video-modal-overlay" onClick={() => setShowVideo(false)}>
                    <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="video-close-btn" onClick={() => setShowVideo(false)}>
                            <FaTimes />
                        </button>
                        <div className="video-wrapper">
                            <iframe
                                src="https://www.youtube.com/embed/meJ1nZVSjAM?autoplay=1&mute=1&loop=1&controls=0&playlist=meJ1nZVSjAM"
                                title="Campus Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen>
                            </iframe>
                        </div>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <div className="campus-hero">
                <div className="campus-hero-overlay"></div>
                <div className="campus-hero-content" data-aos="fade-up">
                    <h1>Experience Campus Life</h1>
                    <p>Discover a vibrant community where learning extends beyond the classroom</p>
                    <div className="hero-buttons">
                        {/* <button className="btn-tour">Take a Virtual Tour</button> */}
                        <button className="btn-video" onClick={() => setShowVideo(true)}>Watch Video</button>
                    </div>
                </div>
            </div>

            {/* Highlights Section */}
            <section className="cl-section-container">
                <div className="cl-section-header" data-aos="fade-up">
                    <h2>Campus Highlights</h2>
                    <p>Our campus offers world-class facilities and a nurturing environment</p>
                </div>
                <div className="highlights-grid">
                    {highlights.map((item, index) => (
                        <div className="highlight-card" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                            <div className="highlight-icon" style={{ backgroundColor: item.iconColor }}>
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Stats Section - Full Width Band */}
            <section className="cl-stats-section">
                <div className="cl-stats-container">
                    <div className="cl-stats-grid">
                        {stats.map((stat, index) => (
                            <div className="cl-stat-item" key={index} data-aos="zoom-in" data-aos-delay={index * 50}>
                                <div className="cl-stat-icon">
                                    {stat.icon}
                                </div>
                                <h3>{stat.count}</h3>
                                <p>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Facilities Section */}
            <section className="cl-section-container" id="facilities">
                <div className="cl-section-header" data-aos="fade-up">
                    <h2>Our Facilities</h2>
                    <p>Everything you need for a complete college experience</p>
                </div>
                <div className="facilities-grid">
                    {mergedFacilities.map((item, index) => {
                        const content = (
                            <>
                                <div className="icon-box" style={{ color: item.color, background: `${item.color}20` }}>
                                    {item.icon}
                                </div>
                                <h3>{item.name}</h3>
                                <p>{item.desc}</p>
                            </>
                        );
                        return item.link ? (
                            <Link to={item.link} className="facility-card" key={index} data-aos="zoom-in" data-aos-delay={index * 50} style={{ textDecoration: 'none', color: 'inherit' }}>
                                {content}
                            </Link>
                        ) : (
                            <div className="facility-card" key={index} data-aos="zoom-in" data-aos-delay={index * 50}>
                                {content}
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Campus Gallery */}
            <section className="gallery-section-container">
                <div className="cl-section-header" data-aos="fade-up">
                    <h2>Campus Gallery</h2>
                    <p>A glimpse into our vibrant campus life</p>
                </div>
                {mergedGallery.length > 0 ? (
                    <div className="gallery-grid">
                        {mergedGallery.map((img, index) => (
                            <div className="gallery-item" key={index} data-aos="fade-up" data-aos-delay={index * 50}>
                                <img src={img.url} alt={img.caption || `Gallery ${index}`} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="gallery-empty-state" data-aos="fade-up">
                        No campus gallery images uploaded yet.
                    </div>
                )}
            </section>


            {/* Student Life Section */}
            <section className="cl-section-container">
                <div className="cl-section-header" data-aos="fade-up">
                    <h2>Student Life & Activities</h2>
                    <p>Beyond academics - clubs, events, and experiences that shape you</p>
                </div>
                <div className="activities-grid">
                    {activities.map((act, index) => (
                        <Link 
                            to={act.link} 
                            className="activity-card" 
                            key={index} 
                            data-aos="fade-up" 
                            data-aos-delay={index * 100}
                            style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                            <div className="activity-img" style={{ backgroundImage: `url(${act.img})` }}>
                                <div className="activity-overlay">
                                    <h3>{act.title}</h3>
                                    <p>{act.desc}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Clubs Section */}
            <section className="std-section-container bg-light">
                <div className="cl-section-header" data-aos="fade-up">
                    <h2>Student Clubs & Organizations</h2>
                    <p>Join over 30+ clubs and find your passion</p>
                </div>
                <div className="clubs-grid">
                    {clubs.map((club, index) => (
                        <Link to={club.path} className="club-card" key={index} data-aos="flip-up" data-aos-delay={index * 50} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <div className="club-icon" style={{ backgroundColor: club.color }}>
                                {club.icon}
                            </div>
                            <h3>{club.name}</h3>
                        </Link>
                    ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '25px' }} data-aos="fade-up">
                    <Link to="/student-centric-activities" className="sc-card-footer" style={{ justifyContent: 'center', fontSize: '1.1rem' }}>
                        View All Clubs & Cells <FaChevronRight size={14} style={{ marginLeft: '10px' }} />
                    </Link>
                </div>
            </section>

            {/* Testimonials */}
            <section className="cl-section-container">
                <div className="cl-section-header" data-aos="fade-up">
                    <h2>What Our Students Say</h2>
                    <p>Hear from those who live the campus experience every day</p>
                </div>
                <div className="testimonials-grid">
                    {testimonials.map((testi, index) => (
                        <div className="cl-testimonial-card" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                            <div className="testi-header">
                                <div className="testi-avatar" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#303877', color: '#fff', fontSize: '1.5rem', fontWeight: 'bold' }}>
                                    {testi.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <h4>{testi.name}</h4>
                                    <span>{testi.role}</span>
                                </div>
                            </div>
                            <div className="testi-stars" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '6px' }}>
                                {[...Array(testi.rating)].map((_, i) => <FaStar key={i} style={{ display: 'inline-block', flexShrink: 0 }} />)}
                            </div>
                            <p>"{testi.text}"</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default CampusLife;
