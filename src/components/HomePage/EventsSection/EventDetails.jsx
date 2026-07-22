import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import eventsData from './eventsData';
import './EventDetails.css';

import Navbar from '../navbar/Navbar';
import Footer from '../Footer/Footer';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const formatTimeAMPM = (timeStr) => {
    if (!timeStr) return '';
    if (timeStr.toLowerCase().includes('am') || timeStr.toLowerCase().includes('pm')) {
        return timeStr;
    }
    const parts = timeStr.split(':');
    if (parts.length >= 2) {
        let hours = parseInt(parts[0], 10);
        const minutes = parts[1];
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        return `${hours}:${minutes} ${ampm}`;
    }
    return timeStr;
};

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const api_url = process.env.REACT_APP_API_URL || '';

        // First check static eventsData
        const staticEvent = eventsData.find(e => String(e.id) === String(id));
        if (staticEvent) {
            setEvent(staticEvent);
            setLoading(false);
            return;
        }

        // If not found, it might be a DB event (prefixed with 'db-' or just id number)
        const dbId = id.startsWith('db-') ? id.replace('db-', '') : id;

        fetch(`${api_url}/kec/events`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch events");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
                    const match = data.find(item => String(item.id) === String(dbId));
                    if (match) {
                        const dateObj = new Date(match.date);
                        const month = months[dateObj.getMonth()];
                        const day = dateObj.getDate();
                        const year = dateObj.getFullYear();
                        const displayDate = `${month} ${day}, ${year}`;

                        setEvent({
                            id: `db-${match.id}`,
                            image: match.image_path.startsWith('http') ? match.image_path : `${api_url}${match.image_path}`,
                            title: match.title,
                            date: displayDate,
                            description: match.description,
                            location: match.location,
                            time: match.time,
                            category: match.category,
                            department: match.department
                        });
                    }
                }
            })
            .catch(err => {
                console.error("Error loading event from DB:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <>
                <Navbar />
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', fontFamily: "'Outfit', sans-serif", fontSize: '1.2rem', fontWeight: 600, color: '#003d5b' }}>
                    Loading event details...
                </div>
                <Footer />
            </>
        );
    }

    if (!event) {
        return (
            <>
                <Navbar />
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', fontFamily: "'Outfit', sans-serif", fontSize: '1.2rem', fontWeight: 600, color: '#d9534f' }}>
                    Event not found.
                    <Link to="/" style={{ marginTop: '1rem', color: '#003d5b', textDecoration: 'underline' }}>Back to Home</Link>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="event-details-page">
                <div className="event-details-container">
                    <Link to="/" className="back-link">&larr; Back to Home</Link>

                    <div className="event-hero">
                        <img src={event.image} alt={event.title} className="event-hero-img" />
                        <div className="event-hero-overlay">
                            <h1>{event.title}</h1>
                            <span className="event-date-badge">{event.date}</span>
                        </div>
                    </div>

                    <div className="event-content">
                        <div className="event-info-grid">
                            <div className="info-item">
                                <div className="info-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="info-text">
                                    <span className="info-label">Time</span>
                                    <span className="info-value">{formatTimeAMPM(event.time) || "Time not specified"}</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <div className="info-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div className="info-text">
                                    <span className="info-label">Location</span>
                                    <span className="info-value">{event.location || "Venue not specified"}</span>
                                </div>
                            </div>
                        </div>

                        <div className="event-description">
                            <h3>About the Event</h3>
                            <p>{event.description || "No description available for this event."}</p>
                        </div>


                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default EventDetails;
